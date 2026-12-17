import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createStore } from '../src/host/state.js'
import { createPush } from '../src/host/push.js'
import { serviceWorkerSource } from '../src/host/service-worker.js'

function setup(t, options = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mobile-companion-push-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  const store = createStore({ dir, logger: { warn: () => {} } })
  const calls = []
  let keygens = 0
  const sender = {
    generateVAPIDKeys() {
      keygens += 1
      return { publicKey: 'PUBLIC_KEY', privateKey: 'PRIVATE_KEY' }
    },
    async sendNotification(subscription, payload, sendOptions) {
      calls.push({ subscription, payload: JSON.parse(payload), sendOptions, rawPayload: payload })
      if (subscription.endpoint.includes('gone-410')) {
        throw Object.assign(new Error('Gone'), { statusCode: 410 })
      }
      if (subscription.endpoint.includes('gone-404')) {
        throw Object.assign(new Error('Missing'), { statusCode: 404 })
      }
      if (subscription.endpoint.includes('fail-500')) {
        throw Object.assign(new Error('Server error'), { statusCode: 500 })
      }
      return { statusCode: 201 }
    },
  }
  const push = createPush({
    store,
    publicHost: options.publicHost ?? 'dsh.example.com',
    sender,
    logger: { warn: () => {} },
  })
  return { store, push, calls, sender, get keygens() { return keygens } }
}

function add(push, endpoint) {
  push.addSubscription({
    endpoint,
    expirationTime: null,
    keys: { p256dh: `p256dh-${endpoint}`, auth: `auth-${endpoint}` },
  })
}

test('VAPID keys are generated once and persisted', (t) => {
  const context = setup(t)
  const { store, push } = context
  assert.equal(push.publicKey(), 'PUBLIC_KEY')
  assert.equal(context.keygens, 1)
  assert.deepEqual(store.get().vapid, { publicKey: 'PUBLIC_KEY', privateKey: 'PRIVATE_KEY' })
  assert.equal(push.publicKey(), 'PUBLIC_KEY')
  assert.equal(context.keygens, 1)
})

test('notifyAll sends, records failures, and removes gone subscriptions', async (t) => {
  const { store, push, calls } = setup(t)
  add(push, 'https://push.example/good')
  add(push, 'https://push.example/gone-410')
  add(push, 'https://push.example/gone-404')
  add(push, 'https://push.example/fail-500')

  const payload = {
    title: '会话标题',
    body: '需要审批',
    tag: 'harness-s1',
    data: { kind: 'harness', sessionId: 's1', status: 'approval', at: 123 },
  }
  const result = await push.notifyAll(payload)
  assert.deepEqual(result, { sent: 1, removed: 2, failed: 1 })
  assert.equal(calls.length, 4)
  assert.deepEqual(calls[0].payload, payload)
  assert.equal(calls[0].sendOptions.vapidDetails.publicKey, 'PUBLIC_KEY')
  assert.equal(calls[0].sendOptions.vapidDetails.privateKey, 'PRIVATE_KEY')
  assert.equal(calls[0].sendOptions.vapidDetails.subject, 'https://dsh.example.com')
  assert.equal(calls[0].sendOptions.TTL, 3600)
  const endpoints = store.get().subscriptions.map(sub => sub.endpoint).sort()
  assert.deepEqual(endpoints, [
    'https://push.example/fail-500',
    'https://push.example/good',
  ])
})

test('notifyTest targets one endpoint and returns delivery counts', async (t) => {
  const { push, calls } = setup(t)
  add(push, 'https://push.example/one')
  add(push, 'https://push.example/two')
  const result = await push.notifyTest('https://push.example/one')
  assert.deepEqual(result, { sent: 1, removed: 0, failed: 0 })
  assert.equal(calls.length, 1)
  assert.equal(calls[0].subscription.endpoint, 'https://push.example/one')
  assert.equal(calls[0].payload.tag, 'mobile-companion-test')
  assert.equal(calls[0].payload.title, '手机伴侣')
})

test('subscriptions dedupe and remove by endpoint', (t) => {
  const { store, push } = setup(t)
  add(push, 'https://push.example/same')
  push.addSubscription({
    endpoint: 'https://push.example/same',
    keys: { p256dh: 'replacement', auth: 'replacement-auth' },
  })
  assert.equal(store.get().subscriptions.length, 1)
  assert.equal(store.get().subscriptions[0].keys.p256dh, 'replacement')
  assert.equal(push.removeSubscription('https://push.example/same'), true)
  assert.equal(push.removeSubscription('https://push.example/same'), false)
  assert.equal(store.get().subscriptions.length, 0)
  assert.throws(() => push.addSubscription({ endpoint: '', keys: {} }))
})

test('service worker only handles push and notification clicks', () => {
  assert.match(serviceWorkerSource, /addEventListener\('push'/)
  assert.match(serviceWorkerSource, /addEventListener\('notificationclick'/)
  assert.doesNotMatch(serviceWorkerSource, /addEventListener\('fetch'/)
  assert.doesNotMatch(serviceWorkerSource, /caches\./)
})
