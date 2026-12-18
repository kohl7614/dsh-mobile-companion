const ZCODE_OFFICIAL_REMOTE_URL_MAX = 2048

export function normalizeZcodeOfficialRemoteUrl(value) {
  if (typeof value !== 'string') return ''
  const trimmed = value.trim()
  if (trimmed.length === 0 || trimmed.length > ZCODE_OFFICIAL_REMOTE_URL_MAX) return ''
  let url
  try {
    url = new URL(trimmed)
  } catch {
    return ''
  }
  if (url.protocol !== 'https:') return ''
  if (url.username || url.password) return ''
  return trimmed
}

async function request(pathname, options = {}) {
  const url = new URL(pathname, document.baseURI)
  const init = {
    method: options.method ?? 'GET',
    credentials: 'same-origin',
    cache: 'no-store',
    headers: { accept: 'application/json' },
    signal: options.signal,
  }
  if (options.body !== undefined) {
    init.headers['content-type'] = 'application/json'
    init.body = JSON.stringify(options.body)
  }
  const response = await fetch(url, init)
  const text = await response.text()
  let data
  try { data = text === '' ? undefined : JSON.parse(text) } catch { data = undefined }
  if (!response.ok) {
    const message = typeof data?.error === 'string' ? data.error : `HTTP ${response.status}`
    throw new Error(message)
  }
  return data
}

export const getSettings = () => request('/mobile/api/settings')
export const updateSettings = (patch) => request('/mobile/api/settings', { method: 'PATCH', body: patch })
export const getPushKey = () => request('/mobile/api/push/key')
export const subscribePush = (subscription) => request('/mobile/api/push/subscribe', { method: 'POST', body: subscription })
export const unsubscribePush = (endpoint) => request('/mobile/api/push/unsubscribe', { method: 'POST', body: { endpoint } })
export const sendTestNotification = (endpoint) => request('/mobile/api/push/test', {
  method: 'POST',
  body: endpoint ? { endpoint } : {},
})
export const getZcodeDesktopTasks = (limit = 20, signal) => request(
  `/mobile/api/zcode/desktop/tasks?limit=${encodeURIComponent(limit)}`,
  { signal },
)
export const getZcodeDesktopTask = (id, limit = 200, signal) => request(
  `/mobile/api/zcode/desktop/tasks/${encodeURIComponent(id)}?limit=${encodeURIComponent(limit)}`,
  { signal },
)
export const getZcodePhoneTasks = (signal) => request('/mobile/api/zcode/tasks', { signal })
export const getZcodePhoneTask = (id, signal) => request(
  `/mobile/api/zcode/tasks/${encodeURIComponent(id)}`,
  { signal },
)
export const getZcodePhoneWorkspaces = (signal) => request('/mobile/api/zcode/workspaces', { signal })
export const createZcodePhoneTask = (draft) => request('/mobile/api/zcode/tasks', {
  method: 'POST',
  body: draft,
})
export const sendZcodePhoneInput = (id, content) => request(
  `/mobile/api/zcode/tasks/${encodeURIComponent(id)}/input`,
  { method: 'POST', body: { content } },
)
export const stopZcodePhoneTask = (id) => request(
  `/mobile/api/zcode/tasks/${encodeURIComponent(id)}/stop`,
  { method: 'POST', body: {} },
)
export const answerZcodePhonePermission = (id, body) => request(
  `/mobile/api/zcode/tasks/${encodeURIComponent(id)}/permission`,
  { method: 'POST', body },
)
export const answerZcodePhoneUserInput = (id, body) => request(
  `/mobile/api/zcode/tasks/${encodeURIComponent(id)}/user-input`,
  { method: 'POST', body },
)
