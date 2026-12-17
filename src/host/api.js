function settingsResult({ store, bridge, publicHost }) {
  return {
    settings: store.get().settings,
    bridge: typeof bridge?.status === 'function' ? bridge.status() : null,
    publicHost: publicHost ?? null,
  }
}

function readSettingsUpdate(body) {
  if (body === undefined || body === null) return {}
  if (typeof body !== 'object' || Array.isArray(body)) throw new Error('Body must be a JSON object')
  const update = {}
  for (const key of Object.keys(body)) {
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

function pushUnavailable() {
  return { status: 503, body: { error: 'push notifications unavailable' } }
}

/**
 * Owner-only JSON API for the mobile companion.
 * The actual HTTP transport is supplied by routes.js; this module stays
 * testable without a Harness Host.
 */
export function createApi({ store, bridge, publicHost = null, power, push, zcode, config = {}, logger = console }) {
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
          power?.refresh?.()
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

    return { status: 404, body: { error: 'not found' } }
  }

  return { handle }
}
