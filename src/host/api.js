const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }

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

    return { status: 404, body: { error: 'not found' } }
  }

  return { handle }
}
