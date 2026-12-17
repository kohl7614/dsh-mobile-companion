export const serviceWorkerSource = `
'use strict'

self.addEventListener('push', function (event) {
  var payload = {}
  if (event.data) {
    try {
      payload = event.data.json()
    } catch (error) {
      payload = {}
    }
  }
  if (!payload || typeof payload !== 'object') payload = {}
  var data = payload.data && typeof payload.data === 'object' ? payload.data : {}
  var title = typeof payload.title === 'string' && payload.title ? payload.title : 'DeepSeek Harness'
  var body = typeof payload.body === 'string' ? payload.body : ''
  var options = { body: body, data: data }
  if (typeof payload.tag === 'string' && payload.tag) options.tag = payload.tag
  if (typeof data.at === 'number') options.timestamp = data.at
  event.waitUntil(self.registration.showNotification(title, options))
})

self.addEventListener('notificationclick', function (event) {
  event.notification.close()
  var data = event.notification.data && typeof event.notification.data === 'object'
    ? event.notification.data
    : {}
  var requested = typeof data.url === 'string' && data.url ? data.url : '/'
  var target = new URL(requested, self.location.origin).href
  event.waitUntil((async function () {
    var list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].url === target && typeof list[i].focus === 'function') {
        await list[i].focus()
        return
      }
    }
    if (list.length > 0) {
      try {
        await list[0].focus()
        return
      } catch (error) {
        // Fall through to opening a window.
      }
    }
    await self.clients.openWindow(target)
  })())
})
`
