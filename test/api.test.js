import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createStore } from '../src/host/state.js'
import { createApi } from '../src/host/api.js'

function setup(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mobile-companion-api-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  const store = createStore({ dir })
  let refreshed = 0
  const power = { refresh: () => { refreshed += 1 } }
  const bridge = { status: () => ({ listening: true, port: 17861 }) }
  const api = createApi({ store, bridge, publicHost: 'dsh.example.com', power })
  const owner = { principal: { kind: 'owner' } }
  const call = (overrides = {}) => api.handle({
    method: 'GET',
    pathname: '/mobile/api/settings',
    query: new URLSearchParams(),
    peer: owner,
    ...overrides,
  })
  return { api, store, power, call, owner, get refreshed() { return refreshed } }
}

test('API rejects missing or non-owner peers', async (t) => {
  const { call } = setup(t)
  assert.equal((await call({ peer: undefined })).status, 401)
  assert.equal((await call({ peer: { principal: { kind: 'guest' } } })).status, 403)
})

test('settings API returns and updates owner settings', async (t) => {
  const context = setup(t)
  const { call, store } = context
  const initial = await call()
  assert.equal(initial.status, 200)
  assert.deepEqual(initial.body.settings, { keepAwake: true, notifier: true })
  assert.deepEqual(initial.body.bridge, { listening: true, port: 17861 })
  assert.equal(initial.body.publicHost, 'dsh.example.com')

  const updated = await call({ method: 'POST', body: { notifier: false } })
  assert.equal(updated.status, 200)
  assert.equal(updated.body.settings.notifier, false)
  assert.equal(updated.body.settings.keepAwake, true)
  assert.equal(store.get().settings.notifier, false)
  assert.equal(context.refreshed, 1)

  assert.equal((await call({ method: 'POST', body: { bogus: true } })).status, 400)
  assert.equal((await call({ method: 'DELETE' })).status, 405)
  assert.equal((await call({ pathname: '/mobile/api/unknown' })).status, 404)
})

test('push API exposes the key, validates subscriptions, and delegates sends', async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mobile-companion-push-api-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  const store = createStore({ dir, logger: { warn: () => {} } })
  const added = []
  const removed = []
  const tested = []
  const push = {
    publicKey: () => 'PUBLIC_KEY',
    addSubscription: subscription => { added.push(subscription) },
    removeSubscription: endpoint => { removed.push(endpoint); return true },
    notifyTest: async endpoint => {
      tested.push(endpoint)
      return { sent: endpoint ? 1 : 2, removed: 0, failed: 0 }
    },
  }
  const bridge = { status: () => ({ listening: true, port: 17861 }) }
  const api = createApi({ store, bridge, publicHost: 'dsh.example.com', push })
  const owner = { principal: { kind: 'owner' } }
  const call = (pathname, method, body) => api.handle({
    method,
    pathname,
    query: new URLSearchParams(),
    body,
    peer: owner,
  })

  const key = await call('/mobile/api/push/key', 'GET')
  assert.equal(key.status, 200)
  assert.deepEqual(key.body, { publicKey: 'PUBLIC_KEY' })

  const subscription = {
    endpoint: 'https://push.example/sub',
    expirationTime: null,
    keys: { p256dh: 'key', auth: 'secret' },
  }
  assert.equal((await call('/mobile/api/push/subscribe', 'POST', subscription)).status, 200)
  assert.deepEqual(added, [subscription])
  assert.equal((await call('/mobile/api/push/subscribe', 'POST', { endpoint: 'http://push.example/sub' })).status, 400)
  assert.equal((await call('/mobile/api/push/subscribe', 'POST', { endpoint: 'https://push.example/sub' })).status, 400)
  assert.equal(added.length, 1)

  assert.equal((await call('/mobile/api/push/unsubscribe', 'POST', { endpoint: subscription.endpoint })).status, 200)
  assert.deepEqual(removed, [subscription.endpoint])

  const testAll = await call('/mobile/api/push/test', 'POST', {})
  assert.equal(testAll.status, 200)
  assert.deepEqual(testAll.body, { sent: 2, removed: 0, failed: 0 })
  assert.deepEqual(tested, [undefined])
  const testOne = await call('/mobile/api/push/test', 'POST', { endpoint: subscription.endpoint })
  assert.equal(testOne.status, 200)
  assert.deepEqual(tested, [undefined, subscription.endpoint])

  assert.equal((await call('/mobile/api/push/key', 'POST')).status, 405)
  assert.equal((await call('/mobile/api/push/key', 'GET', undefined)).status, 200)
})

test('desktop ZCode API is owner-only, handles availability, and forwards limits', async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mobile-companion-zcode-api-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  const store = createStore({ dir, logger: { warn: () => {} } })
  const calls = []
  let available = true
  const tasks = [{
    id: 'sess_a',
    title: 'Alpha',
    workspacePath: '/work/a',
    status: 'running',
    mode: 'build',
    model: 'model-a',
    updatedAt: 3000,
  }]
  const detail = { ...tasks[0], messages: [], messageCount: 0, truncated: false }
  const zcode = {
    available: () => available,
    listDesktopTasks: ({ limit }) => { calls.push(['list', limit]); return tasks },
    getDesktopTask: ({ id, limit }) => { calls.push(['detail', id, limit]); return id === 'sess_a' ? detail : null },
  }
  const api = createApi({ store, bridge: { status: () => ({ listening: true, port: 17861 }) }, zcode })
  const owner = { principal: { kind: 'owner' } }
  const call = (pathname, method = 'GET', body, query = new URLSearchParams(), peer = owner) => api.handle({
    method, pathname, query, body, peer,
  })

  const list = await call('/mobile/api/zcode/desktop/tasks', 'GET', undefined, new URLSearchParams('limit=5'))
  assert.equal(list.status, 200)
  assert.deepEqual(list.body, { available: true, tasks })
  assert.deepEqual(calls[0], ['list', 5])

  const one = await call('/mobile/api/zcode/desktop/tasks/sess_a', 'GET', undefined, new URLSearchParams('limit=50'))
  assert.equal(one.status, 200)
  assert.deepEqual(one.body, { available: true, task: detail })
  assert.deepEqual(calls[1], ['detail', 'sess_a', 50])
  assert.equal((await call('/mobile/api/zcode/desktop/tasks/missing')).status, 404)

  available = false
  const unavailable = await call('/mobile/api/zcode/desktop/tasks')
  assert.equal(unavailable.status, 200)
  assert.equal(unavailable.body.available, false)
  assert.deepEqual(unavailable.body.tasks, [])
  const unavailableDetail = await call('/mobile/api/zcode/desktop/tasks/sess_a')
  assert.equal(unavailableDetail.status, 200)
  assert.equal(unavailableDetail.body.available, false)

  assert.equal((await call('/mobile/api/zcode/desktop/tasks', 'GET', undefined, new URLSearchParams(), { principal: { kind: 'guest' } })).status, 403)
  assert.equal((await call('/mobile/api/zcode/desktop/tasks', 'GET', undefined, new URLSearchParams(), null)).status, 401)
  assert.equal((await call('/mobile/api/zcode/desktop/tasks', 'POST')).status, 405)
})
