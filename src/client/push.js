import { getPushKey, subscribePush, unsubscribePush } from './api.js'

export const SERVICE_WORKER_PATH = '/mobile-companion-sw.js'

function pushError(code) {
  const error = new Error(code)
  error.code = code
  return error
}

function withTimeout(promise, timeoutMs, code) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(pushError(code)), timeoutMs)
    Promise.resolve(promise).then(
      (value) => { clearTimeout(timer); resolve(value) },
      (error) => { clearTimeout(timer); reject(error) },
    )
  })
}

export function isDesktopPage() {
  try { return typeof globalThis !== 'undefined' && 'dshDesktop' in globalThis } catch { return false }
}

export function isAppleMobile() {
  try {
    const ua = navigator.userAgent || ''
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  } catch {
    return false
  }
}

export function isStandaloneApp() {
  try {
    if (typeof window.matchMedia === 'function' && window.matchMedia('(display-mode: standalone)').matches) return true
    return window.navigator.standalone === true
  } catch {
    return false
  }
}

export function supportsWebPush() {
  try {
    return !isDesktopPage()
      && typeof window !== 'undefined'
      && window.location.protocol === 'https:'
      && window.isSecureContext === true
      && 'serviceWorker' in navigator
      && 'PushManager' in window
      && 'Notification' in window
  } catch {
    return false
  }
}

export function shouldRegisterServiceWorker() {
  try {
    return !isDesktopPage()
      && typeof window !== 'undefined'
      && window.location.protocol === 'https:'
      && 'serviceWorker' in navigator
  } catch {
    return false
  }
}

export async function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) throw pushError('unsupported')
  if (isDesktopPage()) throw pushError('desktop')
  return navigator.serviceWorker.register(SERVICE_WORKER_PATH, { scope: '/' })
}

async function ensureRegistration() {
  if (!('serviceWorker' in navigator)) throw pushError('unsupported')
  await withTimeout(registerServiceWorker(), 8000, 'registration-timeout')
  return withTimeout(navigator.serviceWorker.ready, 8000, 'registration-timeout')
}

export function urlBase64ToUint8Array(value) {
  if (typeof value !== 'string' || value.length === 0) throw pushError('push-key-missing')
  const padding = '='.repeat((4 - (value.length % 4)) % 4)
  const base64 = (value + padding).replace(/-/g, '+').replace(/_/g, '/')
  const raw = atob(base64)
  const bytes = new Uint8Array(raw.length)
  for (let index = 0; index < raw.length; index += 1) bytes[index] = raw.charCodeAt(index)
  return bytes
}

function sameBytes(left, right) {
  if (!left || !right || left.length !== right.length) return false
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) return false
  }
  return true
}

export function subscriptionMatchesKey(subscription, publicKey) {
  try {
    const current = subscription?.options?.applicationServerKey
    if (!current) return false
    const actual = current instanceof ArrayBuffer
      ? new Uint8Array(current)
      : (ArrayBuffer.isView(current) ? new Uint8Array(current.buffer, current.byteOffset, current.byteLength) : null)
    return sameBytes(actual, urlBase64ToUint8Array(publicKey))
  } catch {
    return false
  }
}

export async function getPushState() {
  if (isDesktopPage()) return { phase: 'desktop' }
  if (isAppleMobile() && !isStandaloneApp()) return { phase: 'ios-install' }
  if (!supportsWebPush()) return { phase: 'unsupported' }
  const permission = window.Notification.permission
  if (permission === 'denied') {
    return { phase: 'ready', permission, subscribed: false, keyMatches: true, publicKey: null, subscription: null }
  }
  const keyData = await getPushKey()
  const publicKey = keyData?.publicKey
  if (typeof publicKey !== 'string' || publicKey.length === 0) throw pushError('push-key-missing')
  const registration = await ensureRegistration()
  const subscription = await registration.pushManager.getSubscription()
  return {
    phase: 'ready',
    permission,
    subscribed: subscription !== null,
    keyMatches: subscription ? subscriptionMatchesKey(subscription, publicKey) : true,
    publicKey,
    subscription,
  }
}

async function requestPushPermission() {
  if (typeof window.Notification === 'undefined') throw pushError('unsupported')
  if (window.Notification.permission === 'granted') return 'granted'
  if (window.Notification.permission === 'denied') throw pushError('permission-denied')
  const result = await window.Notification.requestPermission()
  if (result !== 'granted') throw pushError('permission-denied')
  return result
}

export async function enablePush(publicKeyOrGetter) {
  if (isDesktopPage()) throw pushError('desktop')
  if (isAppleMobile() && !isStandaloneApp()) throw pushError('ios-install')
  if (!supportsWebPush()) throw pushError('unsupported')
  await requestPushPermission()
  const publicKey = typeof publicKeyOrGetter === 'function'
    ? await publicKeyOrGetter()
    : publicKeyOrGetter
  if (typeof publicKey !== 'string' || publicKey.length === 0) throw pushError('push-key-missing')
  const applicationServerKey = urlBase64ToUint8Array(publicKey)
  const registration = await ensureRegistration()
  let subscription = await registration.pushManager.getSubscription()
  if (subscription && !subscriptionMatchesKey(subscription, publicKey)) {
    await subscription.unsubscribe()
    subscription = null
  }
  if (!subscription) {
    try {
      subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey })
    } catch (error) {
      if (error?.name === 'NotAllowedError' || error?.name === 'SecurityError') {
        throw pushError('permission-denied')
      }
      throw pushError('subscribe-failed')
    }
  }
  const json = subscription.toJSON()
  if (!json || !json.keys) throw pushError('subscription-incomplete')
  await subscribePush(json)
  return { subscription, publicKey }
}

export async function disablePush() {
  if (!supportsWebPush()) throw pushError('unsupported')
  const registration = await navigator.serviceWorker.getRegistration()
  if (!registration) return false
  const subscription = await registration.pushManager.getSubscription()
  if (!subscription) return false
  try {
    await unsubscribePush(subscription.endpoint)
  } catch {
    // The push service will reject this subscription later and the Host removes it.
  }
  await subscription.unsubscribe()
  return true
}
