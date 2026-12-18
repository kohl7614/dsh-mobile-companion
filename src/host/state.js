import fs from 'node:fs'
import path from 'node:path'

function defaults() {
  return {
    version: 1,
    settings: { keepAwake: true, notifier: true, zcodeOfficialRemoteUrl: '' },
    vapid: null,
    subscriptions: [],
  }
}

function normalize(input) {
  const base = defaults()
  if (!input || typeof input !== 'object' || Array.isArray(input)) return base
  const state = { ...base, ...input }
  state.version = 1
  state.settings = { ...base.settings, ...(input.settings && typeof input.settings === 'object' ? input.settings : {}) }
  state.settings.keepAwake = state.settings.keepAwake !== false
  state.settings.notifier = state.settings.notifier !== false
  state.settings.zcodeOfficialRemoteUrl = typeof state.settings.zcodeOfficialRemoteUrl === 'string'
    ? state.settings.zcodeOfficialRemoteUrl.trim()
    : ''
  if (input.vapid && typeof input.vapid === 'object'
    && typeof input.vapid.publicKey === 'string' && typeof input.vapid.privateKey === 'string') {
    state.vapid = { publicKey: input.vapid.publicKey, privateKey: input.vapid.privateKey }
  } else {
    state.vapid = null
  }
  state.subscriptions = Array.isArray(input.subscriptions)
    ? input.subscriptions.filter(sub => sub && typeof sub.endpoint === 'string' && sub.keys
      && typeof sub.keys.p256dh === 'string' && typeof sub.keys.auth === 'string')
    : []
  return state
}

/**
 * A tiny 0600 JSON state file for the mobile companion.
 * @param {{ dir: string, logger?: Console }} options
 */
export function createStore({ dir, logger = console }) {
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 })
  try { fs.chmodSync(dir, 0o700) } catch {}
  const file = path.join(dir, 'state.json')
  let saved = 0
  let state = load()

  function load() {
    if (!fs.existsSync(file)) {
      const fresh = defaults()
      write(fresh)
      return fresh
    }
    try {
      return normalize(JSON.parse(fs.readFileSync(file, 'utf8')))
    } catch (error) {
      try {
        const backup = `${file}.corrupt-${Date.now()}`
        fs.renameSync(file, backup)
        logger.warn?.(`[mobile-companion] state file was unreadable; moved it to ${backup}`)
      } catch {}
      const fresh = defaults()
      write(fresh)
      return fresh
    }
  }

  function write(next) {
    const tmp = `${file}.${process.pid}.tmp`
    fs.writeFileSync(tmp, `${JSON.stringify(next, null, 2)}\n`, { mode: 0o600 })
    fs.renameSync(tmp, file)
    fs.chmodSync(file, 0o600)
    saved += 1
  }

  return {
    path: file,
    /** @returns {ReturnType<typeof defaults>} a defensive copy */
    get() {
      return structuredClone(state)
    },
    /** Mutate a copy, persist it, and return the new copy. */
    update(mutator) {
      if (typeof mutator !== 'function') throw new TypeError('store.update requires a function')
      const draft = structuredClone(state)
      mutator(draft)
      state = normalize(draft)
      write(state)
      return structuredClone(state)
    },
    get saved() {
      return saved
    },
  }
}
