function settingsResult({ store, bridge, publicHost }) {
  return {
    settings: store.get().settings,
    bridge: typeof bridge?.status === 'function' ? bridge.status() : null,
    publicHost: publicHost ?? null,
  }
}

const ZCODE_OFFICIAL_REMOTE_URL_MAX = 2048

function readZcodeOfficialRemoteUrl(value) {
  if (typeof value !== 'string') throw new Error('zcodeOfficialRemoteUrl must be a string')
  const trimmed = value.trim()
  if (trimmed.length === 0) return ''
  if (trimmed.length > ZCODE_OFFICIAL_REMOTE_URL_MAX) {
    throw new Error('zcodeOfficialRemoteUrl is too long')
  }
  let url
  try {
    url = new URL(trimmed)
  } catch {
    throw new Error('zcodeOfficialRemoteUrl is not a valid URL')
  }
  if (url.protocol !== 'https:') throw new Error('zcodeOfficialRemoteUrl must use https')
  if (url.username || url.password) throw new Error('zcodeOfficialRemoteUrl must not contain credentials')
  return trimmed
}

function readSettingsUpdate(body) {
  if (body === undefined || body === null) return {}
  if (typeof body !== 'object' || Array.isArray(body)) throw new Error('Body must be a JSON object')
  const update = {}
  for (const key of Object.keys(body)) {
    if (key === 'zcodeOfficialRemoteUrl') {
      update[key] = readZcodeOfficialRemoteUrl(body[key])
      continue
    }
    if (key !== 'keepAwake' && key !== 'notifier') throw new Error(`Unknown setting: ${key}`)
    if (typeof body[key] !== 'boolean') throw new Error(`${key} must be a boolean`)
    update[key] = body[key]
  }
  return update
}

function readSubscription(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new Error('subscription must be a JSON object')
  }
  if (typeof body.endpoint !== 'string' || body.endpoint.length === 0 || body.endpoint.length > 4096) {
    throw new Error('subscription endpoint is required')
  }
  let endpoint
  try {
    endpoint = new URL(body.endpoint)
  } catch {
    throw new Error('subscription endpoint is invalid')
  }
  if (endpoint.protocol !== 'https:') throw new Error('subscription endpoint must use https')
  if (!body.keys || typeof body.keys !== 'object' || Array.isArray(body.keys)
    || typeof body.keys.p256dh !== 'string' || body.keys.p256dh.length === 0
    || typeof body.keys.auth !== 'string' || body.keys.auth.length === 0) {
    throw new Error('subscription keys are required')
  }
  return {
    endpoint: body.endpoint,
    keys: { p256dh: body.keys.p256dh, auth: body.keys.auth },
    expirationTime: Number.isFinite(body.expirationTime) ? body.expirationTime : null,
  }
}

function readEndpoint(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new Error('endpoint is required')
  }
  if (typeof body.endpoint !== 'string' || body.endpoint.length === 0 || body.endpoint.length > 4096) {
    throw new Error('endpoint is required')
  }
  return body.endpoint
}

function readLimit(query, fallback, maximum) {
  const raw = query?.get?.('limit')
  if (raw === null || raw === undefined || raw === '') return fallback
  const value = Number(raw)
  if (!Number.isInteger(value) || value <= 0) return fallback
  return Math.min(value, maximum)
}

function pushUnavailable() {
  return { status: 503, body: { error: 'push notifications unavailable' } }
}

function zcodeTaskAvailability(zcodeTasks) {
  if (!zcodeTasks) return { available: false, reason: 'ZCode phone tasks are unavailable' }
  let available = false
  try {
    available = typeof zcodeTasks.available === 'function' ? zcodeTasks.available() === true : true
  } catch {
    available = false
  }
  const reason = typeof zcodeTasks.unavailableReason === 'string' && zcodeTasks.unavailableReason
    ? zcodeTasks.unavailableReason
    : (available ? null : 'ZCode phone tasks are unavailable')
  return { available, reason }
}

function zcodeTaskErrorResult(error, logger) {
  const code = error && error.code
  const message = error && typeof error.message === 'string' && error.message
    ? error.message
    : 'ZCode phone task request failed'
  if (code === 'ZCODE_TASK_NOT_FOUND') return { status: 404, body: { error: message } }
  if (code === 'ZCODE_TASK_INVALID') return { status: 400, body: { error: message } }
  if (code === 'ZCODE_TASK_CONFLICT') return { status: 409, body: { error: message } }
  if (code === 'ZCODE_TASK_UNAVAILABLE' || code === 'ZCODE_TASK_BACKEND') {
    return { status: 503, body: { error: message } }
  }
  logger?.warn?.(`[mobile-companion] ZCode phone task API failed: ${message}`)
  return { status: 503, body: { error: 'ZCode phone tasks are temporarily unavailable' } }
}

/**
 * Owner-only JSON API for the mobile companion.
 * The actual HTTP transport is supplied by routes.js; this module stays
 * testable without a Harness Host.
 */
export function createApi({
  store,
  bridge,
  publicHost = null,
  power,
  push,
  zcode,
  zcodeTasks,
  config = {},
  logger = console,
}) {
  async function handlePhoneZcode({ method, pathname, body }) {
    if (pathname === '/mobile/api/zcode/workspaces') {
      if (method !== 'GET') {
        return { status: 405, headers: { allow: 'GET' }, body: { error: 'method not allowed' } }
      }
      const availability = zcodeTaskAvailability(zcodeTasks)
      try {
        const workspaces = zcodeTasks && typeof zcodeTasks.listWorkspaces === 'function'
          ? await zcodeTasks.listWorkspaces()
          : []
        return {
          status: 200,
          body: {
            available: availability.available,
            workspaces,
            ...(availability.available ? {} : { error: availability.reason }),
          },
        }
      } catch (error) {
        return zcodeTaskErrorResult(error, logger)
      }
    }

    const tasksBase = '/mobile/api/zcode/tasks'
    if (pathname === tasksBase) {
      if (method === 'GET') {
        const availability = zcodeTaskAvailability(zcodeTasks)
        try {
          const tasks = zcodeTasks && typeof zcodeTasks.list === 'function' ? zcodeTasks.list() : []
          return {
            status: 200,
            body: {
              available: availability.available,
              tasks,
              ...(availability.available ? {} : { error: availability.reason }),
            },
          }
        } catch (error) {
          return zcodeTaskErrorResult(error, logger)
        }
      }
      if (method === 'POST') {
        if (!zcodeTasks) {
          return { status: 503, body: { error: 'ZCode phone tasks are unavailable' } }
        }
        const availability = zcodeTaskAvailability(zcodeTasks)
        if (!availability.available) {
          return { status: 503, body: { error: availability.reason } }
        }
        try {
          const task = await zcodeTasks.create(body)
          return { status: 200, body: { task } }
        } catch (error) {
          return zcodeTaskErrorResult(error, logger)
        }
      }
      return { status: 405, headers: { allow: 'GET, POST' }, body: { error: 'method not allowed' } }
    }

    if (!pathname.startsWith(`${tasksBase}/`)) return null
    const rest = pathname.slice(tasksBase.length + 1)
    const segments = rest.split('/')
    if (segments.length > 2) return { status: 404, body: { error: 'not found' } }
    let id
    let action
    try {
      id = decodeURIComponent(segments[0] ?? '')
      action = segments.length === 2 ? decodeURIComponent(segments[1]) : null
    } catch {
      return { status: 400, body: { error: 'invalid task id' } }
    }
    if (!id) return { status: 400, body: { error: 'invalid task id' } }

    if (action === null) {
      if (method !== 'GET') {
        return { status: 405, headers: { allow: 'GET' }, body: { error: 'method not allowed' } }
      }
      const availability = zcodeTaskAvailability(zcodeTasks)
      if (!availability.available) {
        return { status: 200, body: { available: false, error: availability.reason } }
      }
      try {
        const task = await zcodeTasks.get(id)
        return { status: 200, body: { available: true, task } }
      } catch (error) {
        return zcodeTaskErrorResult(error, logger)
      }
    }

    const actions = new Set(['input', 'stop', 'permission', 'user-input'])
    if (!actions.has(action)) return { status: 404, body: { error: 'not found' } }
    if (method !== 'POST') {
      return { status: 405, headers: { allow: 'POST' }, body: { error: 'method not allowed' } }
    }
    if (!zcodeTasks) {
      return { status: 503, body: { error: 'ZCode phone tasks are unavailable' } }
    }
    const availability = zcodeTaskAvailability(zcodeTasks)
    if (!availability.available) {
      return { status: 503, body: { error: availability.reason } }
    }
    try {
      let task
      if (action === 'input') {
        const content = body && typeof body === 'object' && !Array.isArray(body) ? body.content : undefined
        task = await zcodeTasks.send(id, content)
      } else if (action === 'stop') {
        task = await zcodeTasks.stop(id)
      } else if (action === 'permission') {
        task = await zcodeTasks.answerPermission(id, body)
      } else {
        task = await zcodeTasks.answerUserInput(id, body)
      }
      return { status: 200, body: { task } }
    } catch (error) {
      return zcodeTaskErrorResult(error, logger)
    }
  }

  async function handle({ method, pathname, query, body, peer }) {
    if (peer === undefined || peer === null) {
      return { status: 401, body: { error: 'authentication required' } }
    }
    if (peer.principal?.kind !== 'owner') {
      return { status: 403, body: { error: 'owner only' } }
    }

    if (pathname === '/mobile/api/settings') {
      if (method === 'GET') {
        return { status: 200, body: settingsResult({ store, bridge, publicHost }) }
      }
      if (method === 'POST' || method === 'PATCH') {
        let update
        try {
          update = readSettingsUpdate(body)
        } catch (error) {
          return { status: 400, body: { error: error.message } }
        }
        if (Object.keys(update).length > 0) {
          store.update(state => { Object.assign(state.settings, update) })
          if (Object.hasOwn(update, 'keepAwake') || Object.hasOwn(update, 'notifier')) power?.refresh?.()
        }
        return { status: 200, body: settingsResult({ store, bridge, publicHost }) }
      }
      return { status: 405, headers: { allow: 'GET, POST, PATCH' }, body: { error: 'method not allowed' } }
    }

    if (pathname === '/mobile/api/push/key') {
      if (method !== 'GET') return { status: 405, headers: { allow: 'GET' }, body: { error: 'method not allowed' } }
      if (!push) return pushUnavailable()
      return { status: 200, body: { publicKey: push.publicKey() } }
    }

    if (pathname === '/mobile/api/push/subscribe') {
      if (method !== 'POST') return { status: 405, headers: { allow: 'POST' }, body: { error: 'method not allowed' } }
      if (!push) return pushUnavailable()
      let subscription
      try {
        subscription = readSubscription(body)
      } catch (error) {
        return { status: 400, body: { error: error.message } }
      }
      push.addSubscription(subscription)
      return { status: 200, body: { ok: true } }
    }

    if (pathname === '/mobile/api/push/unsubscribe') {
      if (method !== 'POST') return { status: 405, headers: { allow: 'POST' }, body: { error: 'method not allowed' } }
      if (!push) return pushUnavailable()
      let endpoint
      try {
        endpoint = readEndpoint(body)
      } catch (error) {
        return { status: 400, body: { error: error.message } }
      }
      push.removeSubscription(endpoint)
      return { status: 200, body: { ok: true } }
    }

    if (pathname === '/mobile/api/push/test') {
      if (method !== 'POST') return { status: 405, headers: { allow: 'POST' }, body: { error: 'method not allowed' } }
      if (!push) return pushUnavailable()
      let endpoint
      if (body !== undefined && body !== null) {
        if (typeof body !== 'object' || Array.isArray(body)) {
          return { status: 400, body: { error: 'body must be a JSON object' } }
        }
        if (body.endpoint !== undefined) {
          try {
            endpoint = readEndpoint(body)
          } catch (error) {
            return { status: 400, body: { error: error.message } }
          }
        }
      }
      return { status: 200, body: await push.notifyTest(endpoint) }
    }

    const desktopTasksPath = '/mobile/api/zcode/desktop/tasks'
    if (pathname === desktopTasksPath || pathname.startsWith(`${desktopTasksPath}/`)) {
      if (method !== 'GET') {
        return { status: 405, headers: { allow: 'GET' }, body: { error: 'method not allowed' } }
      }
      const detail = pathname !== desktopTasksPath
      let id = null
      if (detail) {
        const encoded = pathname.slice(desktopTasksPath.length + 1)
        if (encoded.length === 0 || encoded.includes('/')) {
          return { status: 400, body: { error: 'invalid task id' } }
        }
        try {
          id = decodeURIComponent(encoded)
        } catch {
          return { status: 400, body: { error: 'invalid task id' } }
        }
        if (id.length === 0) return { status: 400, body: { error: 'invalid task id' } }
      }

      let available = false
      try {
        available = typeof zcode?.available === 'function' ? zcode.available() : false
      } catch (error) {
        logger.warn?.(`[mobile-companion] ZCode availability check failed: ${error?.message ?? error}`)
        return { status: 503, body: { error: 'ZCode data is temporarily unavailable' } }
      }
      if (!available) {
        return detail
          ? { status: 200, body: { available: false, error: 'ZCode data is unavailable' } }
          : { status: 200, body: { available: false, tasks: [], error: 'ZCode data is unavailable' } }
      }

      try {
        if (detail) {
          const task = zcode.getDesktopTask({ id, limit: readLimit(query, 200, 500) })
          if (!task) return { status: 404, body: { error: 'ZCode task not found' } }
          return { status: 200, body: { available: true, task } }
        }
        const tasks = zcode.listDesktopTasks({ limit: readLimit(query, 20, 100) })
        return { status: 200, body: { available: true, tasks } }
      } catch (error) {
        logger.warn?.(`[mobile-companion] ZCode read failed: ${error?.message ?? error}`)
        return { status: 503, body: { error: 'ZCode data is temporarily unavailable' } }
      }
    }

    const phoneResult = await handlePhoneZcode({ method, pathname, body })
    if (phoneResult) return phoneResult

    return { status: 404, body: { error: 'not found' } }
  }

  return { handle }
}
