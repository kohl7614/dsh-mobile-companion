import http from 'node:http'
import net from 'node:net'

const HOP_BY_HOP = new Set([
  'connection', 'keep-alive', 'proxy-authenticate', 'proxy-authorization',
  'te', 'trailer', 'transfer-encoding', 'upgrade',
])

function forwardable(headers) {
  const out = {}
  for (const [name, value] of Object.entries(headers)) {
    if (value === undefined) continue
    if (HOP_BY_HOP.has(name.toLowerCase())) continue
    out[name] = value
  }
  return out
}

/**
 * A loopback HTTP/WebSocket bridge with a stable port for Cloudflare Tunnel.
 * Keeps the client's Host and Origin so Harness's trust checks pass.
 */
export function createBridge({ targetPort, port = 17861, host = '127.0.0.1', logger = console }) {
  let server = null
  let listening = false
  let actualPort = port
  let lastError
  let starting = null
  let stopRequested = false
  const sockets = new Set()
  const upstreams = new Set()

  function upstreamPort() {
    const current = targetPort()
    if (!Number.isInteger(current) || current <= 0) throw new Error('Harness web port is not ready')
    return current
  }

  function proxyHttp(req, res) {
    let upstream
    try {
      upstream = http.request({
        host: '127.0.0.1',
        port: upstreamPort(),
        method: req.method,
        path: req.url,
        headers: forwardable(req.headers),
        agent: false,
      })
    } catch (error) {
      res.writeHead(502, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' })
      res.end('Bad gateway')
      logger.warn?.(`[mobile-companion] bridge: ${error.message}`)
      return
    }
    upstream.on('response', (upRes) => {
      res.writeHead(upRes.statusCode ?? 502, forwardable(upRes.headers))
      upRes.pipe(res)
    })
    upstream.on('error', (error) => {
      if (!res.headersSent) {
        res.writeHead(502, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' })
        res.end('Bad gateway')
      } else {
        res.destroy(error)
      }
      logger.warn?.(`[mobile-companion] bridge upstream error: ${error.message}`)
    })
    req.on('aborted', () => upstream.destroy())
    req.pipe(upstream)
  }

  function proxyUpgrade(req, socket, head) {
    const fail = (message) => {
      logger.warn?.(`[mobile-companion] bridge upgrade failed: ${message}`)
      try { socket.end('HTTP/1.1 502 Bad Gateway\r\nContent-Length: 0\r\n\r\n') } catch {}
    }
    let portNumber
    try { portNumber = upstreamPort() } catch (error) { fail(error.message); return }

    const upstream = net.connect({ host: '127.0.0.1', port: portNumber })
    sockets.add(upstream)
    upstreams.add(upstream)
    const cleanup = () => {
      sockets.delete(upstream)
      upstreams.delete(upstream)
      socket.destroy()
      upstream.destroy()
    }
    upstream.once('connect', () => {
      let headText = ''
      for (let i = 0; i < req.rawHeaders.length; i += 2) {
        headText += `${req.rawHeaders[i]}: ${req.rawHeaders[i + 1]}\r\n`
      }
      upstream.write(`${req.method} ${req.url} HTTP/1.1\r\n${headText}\r\n`)
      if (head.length > 0) upstream.write(head)
      upstream.pipe(socket)
      socket.pipe(upstream)
    })
    upstream.once('error', (error) => { fail(error.message); cleanup() })
    socket.once('error', cleanup)
    socket.once('end', cleanup)
    upstream.once('end', cleanup)
    upstream.once('close', cleanup)
    socket.once('close', cleanup)
  }

  async function start() {
    if (server !== null) return actualPort
    if (starting !== null) return starting
    lastError = undefined
    stopRequested = false
    starting = new Promise((resolve, reject) => {
      const next = http.createServer()
      next.on('request', proxyHttp)
      next.on('upgrade', proxyUpgrade)
      next.on('connection', (socket) => {
        sockets.add(socket)
        socket.once('close', () => sockets.delete(socket))
      })
      next.on('clientError', (_error, socket) => {
        try { socket.end('HTTP/1.1 400 Bad Request\r\n\r\n') } catch {}
      })
      next.on('error', (error) => {
        lastError = error.message
        if (!listening) reject(error)
        else logger.warn?.(`[mobile-companion] bridge error: ${error.message}`)
      })
      next.listen(port, host, () => {
        if (stopRequested) {
          next.close(() => resolve())
          return
        }
        server = next
        listening = true
        actualPort = next.address().port
        resolve()
      })
    })
    try {
      await starting
      return actualPort
    } finally {
      starting = null
    }
  }

  async function stop() {
    stopRequested = true
    if (starting !== null) {
      try { await starting } catch {}
    }
    if (server === null) return
    const closing = server
    server = null
    listening = false
    await new Promise((resolve) => {
      closing.close(() => resolve())
      for (const socket of [...sockets, ...upstreams]) socket.destroy()
    })
  }

  return {
    start,
    stop,
    status() {
      return { listening, port: actualPort, host, ...(lastError ? { error: lastError } : {}) }
    },
  }
}
