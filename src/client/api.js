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
