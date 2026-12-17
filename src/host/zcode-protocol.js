const DEFAULT_REQUEST_TIMEOUT_MS = 60_000
const MAX_LINE_LENGTH = 16 * 1024 * 1024
const MAX_STDERR_LENGTH = 8 * 1024

function protocolError(message, code, data) {
  const error = new Error(message)
  if (code !== undefined) error.code = code
  if (data !== undefined) error.data = data
  return error
}

function errorResponse(error) {
  const message = error instanceof Error ? error.message : String(error)
  const code = Number.isInteger(error?.code) ? error.code : -32603
  return { code, message }
}

/**
 * ZCode Protocol stdio client. Transcripts are newline-delimited JSON without
 * a jsonrpc field: requests carry an id, responses carry result/error, and
 * server-originated requests carry an id and method.
 */
export function createProtocolClient({
  spawnChild,
  logger = console,
  requestTimeoutMs = DEFAULT_REQUEST_TIMEOUT_MS,
} = {}) {
  if (typeof spawnChild !== 'function') throw new TypeError('spawnChild must be a function')
  const child = spawnChild()
  if (!child || !child.stdin || !child.stdout) throw new TypeError('spawnChild must return a child process')

  const timeout = Number.isFinite(requestTimeoutMs) && requestTimeoutMs > 0
    ? requestTimeoutMs
    : DEFAULT_REQUEST_TIMEOUT_MS
  const pendingRequests = new Map()
  const queuedRequests = []
  const queuedNotifications = []
  let requestHandler = null
  let notificationHandler = null
  let exitHandler = null
  let nextRequestId = 1
  let buffer = ''
  let stderrText = ''
  let disposed = false
  let settled = false
  let exitInfo = null

  function handleStreamError(name, error) {
    const normalized = error instanceof Error ? error : new Error(String(error))
    logger.warn?.(`[mobile-companion] ZCode app server ${name} error: ${normalized.message}`)
    settle({ error: normalized, stderr: stderrText })
  }

  function send(message) {
    if (disposed || settled) return false
    try {
      if (typeof child.stdin.writable !== 'boolean' || !child.stdin.writable) return false
      child.stdin.write(`${JSON.stringify(message)}\n`, error => {
        if (error) handleStreamError('stdin', error)
      })
      return true
    } catch {
      return false
    }
  }

  function sendResult(id, result) {
    send({ id, result: result === undefined ? null : result })
  }

  function sendError(id, error) {
    send({ id, error: errorResponse(error) })
  }

  function rejectPending(error) {
    for (const [id, entry] of pendingRequests) {
      clearTimeout(entry.timer)
      pendingRequests.delete(id)
      entry.reject(error)
    }
  }

  function dispatchServerRequest(message) {
    if (!requestHandler) {
      queuedRequests.push(message)
      return
    }
    Promise.resolve()
      .then(() => requestHandler(message))
      .then(
        result => {
          if (!disposed && !settled) sendResult(message.id, result)
        },
        error => {
          if (!disposed && !settled) sendError(message.id, error)
        },
      )
  }

  function dispatchNotification(message) {
    if (!notificationHandler) {
      queuedNotifications.push(message)
      return
    }
    try {
      notificationHandler(message)
    } catch (error) {
      logger.warn?.(`[mobile-companion] ZCode notification handler failed: ${error?.message ?? error}`)
    }
  }

  function handleLine(line) {
    if (line.length === 0) return
    let message
    try {
      message = JSON.parse(line)
    } catch {
      logger.warn?.('[mobile-companion] ZCode app server wrote an invalid protocol line')
      return
    }
    if (!message || typeof message !== 'object') return

    if (typeof message.method === 'string') {
      if (message.id !== undefined) dispatchServerRequest(message)
      else dispatchNotification(message)
      return
    }

    if (message.id === undefined) return
    const entry = pendingRequests.get(message.id)
    if (!entry) return
    pendingRequests.delete(message.id)
    clearTimeout(entry.timer)
    if (message.error) {
      const error = protocolError(
        typeof message.error.message === 'string' ? message.error.message : 'ZCode protocol request failed',
        Number.isInteger(message.error.code) ? message.error.code : -32603,
        message.error.data,
      )
      entry.reject(error)
      return
    }
    entry.resolve(message.result)
  }

  function settle(info) {
    if (settled) return
    settled = true
    exitInfo = info
    if (disposed) return
    const exitError = info?.error
      ? protocolError(`ZCode app server error: ${info.error.message ?? info.error}`, 'ZCODE_EXITED')
      : protocolError(
        `ZCode app server exited (code ${info?.code ?? 'unknown'}${info?.signal ? `, signal ${info.signal}` : ''})`,
        'ZCODE_EXITED',
      )
    rejectPending(exitError)
    queuedRequests.splice(0)
    queuedNotifications.splice(0)
    if (exitHandler) {
      try {
        exitHandler(info)
      } catch (error) {
        logger.warn?.(`[mobile-companion] ZCode exit handler failed: ${error?.message ?? error}`)
      }
    }
  }

  child.stdout.setEncoding?.('utf8')
  child.stdin.on?.('error', error => handleStreamError('stdin', error))
  child.stdout.on?.('error', error => handleStreamError('stdout', error))
  child.stdout.on('data', chunk => {
    buffer += typeof chunk === 'string' ? chunk : chunk.toString('utf8')
    if (buffer.length > MAX_LINE_LENGTH) {
      logger.warn?.('[mobile-companion] ZCode app server protocol line exceeded the size limit')
      buffer = ''
      return
    }
    let newline
    while ((newline = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, newline).replace(/\r$/, '')
      buffer = buffer.slice(newline + 1)
      handleLine(line)
    }
  })
  if (child.stderr) {
    child.stderr.setEncoding?.('utf8')
    child.stderr.on?.('error', error => handleStreamError('stderr', error))
    child.stderr.on('data', chunk => {
      stderrText += typeof chunk === 'string' ? chunk : chunk.toString('utf8')
      if (stderrText.length > MAX_STDERR_LENGTH) stderrText = stderrText.slice(-MAX_STDERR_LENGTH)
    })
  }
  child.on('error', error => {
    settle({ error: error instanceof Error ? error : new Error(String(error)), stderr: stderrText })
  })
  child.on('exit', (code, signal) => {
    settle({ code, signal, stderr: stderrText })
  })

  function request(method, params, options = {}) {
    if (typeof method !== 'string' || method.length === 0) {
      return Promise.reject(new TypeError('ZCode protocol method must be a non-empty string'))
    }
    if (disposed || settled) {
      return Promise.reject(protocolError('ZCode app server is not running', 'ZCODE_CLOSED'))
    }
    const id = nextRequestId++
    const timeoutMs = Number.isFinite(options.timeoutMs) && options.timeoutMs > 0
      ? options.timeoutMs
      : timeout
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (!pendingRequests.has(id)) return
        pendingRequests.delete(id)
        reject(protocolError(`ZCode request timed out: ${method}`, 'ETIMEDOUT'))
      }, timeoutMs)
      pendingRequests.set(id, { resolve, reject, timer, method })
      const message = { id, method }
      if (params !== undefined) message.params = params
      if (!send(message)) {
        pendingRequests.delete(id)
        clearTimeout(timer)
        reject(protocolError(`ZCode app server did not accept request: ${method}`, 'ZCODE_CLOSED'))
      }
    })
  }

  function onRequest(handler) {
    if (typeof handler !== 'function') throw new TypeError('request handler must be a function')
    requestHandler = handler
    for (const message of queuedRequests.splice(0)) dispatchServerRequest(message)
  }

  function onNotification(handler) {
    if (typeof handler !== 'function') throw new TypeError('notification handler must be a function')
    notificationHandler = handler
    for (const message of queuedNotifications.splice(0)) dispatchNotification(message)
  }

  function onExit(handler) {
    if (typeof handler !== 'function') throw new TypeError('exit handler must be a function')
    exitHandler = handler
    if (settled) {
      queueMicrotask(() => {
        if (exitInfo) {
          try { handler(exitInfo) } catch (error) {
            logger.warn?.(`[mobile-companion] ZCode exit handler failed: ${error?.message ?? error}`)
          }
        }
      })
    }
  }

  function dispose() {
    if (disposed) return
    disposed = true
    rejectPending(protocolError('ZCode app server client was disposed', 'ZCODE_CLOSED'))
    queuedRequests.splice(0)
    queuedNotifications.splice(0)
    try { child.stdin.end?.() } catch {}
    try { child.kill?.('SIGTERM') } catch {}
  }

  return {
    request,
    onRequest,
    onNotification,
    onExit,
    dispose,
    stderr: () => stderrText,
  }
}
