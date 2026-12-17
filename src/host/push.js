import * as webpush from 'web-push'

const TTL_SECONDS = 3600
const TEST_TITLE = '手机伴侣'
const TEST_BODY = '通知测试'

function subjectFor(publicHost) {
  if (typeof publicHost !== 'string' || publicHost.trim() === '') return 'mailto:mobile-companion@localhost'
  const trimmed = publicHost.trim().replace(/\/+$/, '')
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
}

function isGone(error) {
  const status = Number(error?.statusCode)
  return status === 404 || status === 410
}

/**
 * VAPID + subscription sender. The sender is injectable so tests can observe
 * payloads and simulate 404/410 subscription expiry without a push service.
 */
export function createPush({ store, publicHost = null, logger = console, sender = webpush } = {}) {
  const send = typeof sender === 'function'
    ? sender
    : (sender?.sendNotification?.bind(sender) ?? webpush.sendNotification.bind(webpush))
  const generateKeys = (typeof sender?.generateVAPIDKeys === 'function')
    ? sender.generateVAPIDKeys.bind(sender)
    : webpush.generateVAPIDKeys

  function ensureVapid() {
    const current = store.get().vapid
    if (current?.publicKey && current?.privateKey) return current
    const generated = generateKeys()
    const keys = { publicKey: generated.publicKey, privateKey: generated.privateKey }
    store.update((state) => { state.vapid = keys })
    return keys
  }

  function subscriptions() {
    const list = store.get().subscriptions
    return Array.isArray(list) ? list : []
  }

  function removeMany(endpoints) {
    if (endpoints.size === 0) return
    store.update((state) => {
      state.subscriptions = (Array.isArray(state.subscriptions) ? state.subscriptions : [])
        .filter(subscription => !endpoints.has(subscription.endpoint))
    })
  }

  async function sendTo(targets, payload) {
    const keys = ensureVapid()
    const body = JSON.stringify(payload)
    const options = {
      TTL: TTL_SECONDS,
      vapidDetails: {
        subject: subjectFor(publicHost),
        publicKey: keys.publicKey,
        privateKey: keys.privateKey,
      },
    }
    const gone = new Set()
    let sent = 0
    let failed = 0

    await Promise.all(targets.map(async (subscription) => {
      try {
        await send(subscription, body, options)
        sent += 1
      } catch (error) {
        if (isGone(error)) {
          gone.add(subscription.endpoint)
        } else {
          failed += 1
          logger.warn?.(`[mobile-companion] push send failed (${error?.statusCode ?? 'network'})`)
        }
      }
    }))

    removeMany(gone)
    return { sent, removed: gone.size, failed }
  }

  function addSubscription(subscription) {
    if (!subscription || typeof subscription !== 'object') {
      throw new TypeError('subscription must be an object')
    }
    if (typeof subscription.endpoint !== 'string' || subscription.endpoint.length === 0) {
      throw new TypeError('subscription endpoint is required')
    }
    const keys = subscription.keys
    if (!keys || typeof keys.p256dh !== 'string' || typeof keys.auth !== 'string'
      || keys.p256dh.length === 0 || keys.auth.length === 0) {
      throw new TypeError('subscription keys are required')
    }
    const clean = {
      endpoint: subscription.endpoint,
      keys: { p256dh: keys.p256dh, auth: keys.auth },
      expirationTime: Number.isFinite(subscription.expirationTime) ? subscription.expirationTime : null,
    }
    store.update((state) => {
      const next = Array.isArray(state.subscriptions) ? state.subscriptions : []
      const existing = next.findIndex(item => item.endpoint === clean.endpoint)
      if (existing >= 0) next[existing] = clean
      else next.push(clean)
      state.subscriptions = next
    })
    return clean
  }

  function removeSubscription(endpoint) {
    if (typeof endpoint !== 'string' || endpoint.length === 0) return false
    let removed = false
    store.update((state) => {
      const current = Array.isArray(state.subscriptions) ? state.subscriptions : []
      const next = current.filter(subscription => subscription.endpoint !== endpoint)
      removed = next.length !== current.length
      state.subscriptions = next
    })
    return removed
  }

  async function notifyAll(payload) {
    const targets = subscriptions()
    if (targets.length === 0) return { sent: 0, removed: 0, failed: 0 }
    return sendTo(targets, payload)
  }

  async function notifyTest(endpoint) {
    const all = subscriptions()
    const targets = typeof endpoint === 'string' && endpoint.length > 0
      ? all.filter(subscription => subscription.endpoint === endpoint)
      : all
    if (targets.length === 0) return { sent: 0, removed: 0, failed: 0 }
    return sendTo(targets, {
      title: TEST_TITLE,
      body: TEST_BODY,
      tag: 'mobile-companion-test',
      data: { kind: 'test', at: Date.now() },
    })
  }

  return {
    publicKey() {
      return ensureVapid().publicKey
    },
    addSubscription,
    removeSubscription,
    notifyAll,
    notifyTest,
  }
}
