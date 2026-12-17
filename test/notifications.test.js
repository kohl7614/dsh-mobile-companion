import test from 'node:test'
import assert from 'node:assert/strict'
import { createNotifier, installNotifications } from '../src/host/notifications.js'

function makeStore({ notifier = true, subscriptions } = {}) {
  const state = {
    settings: { keepAwake: true, notifier },
    subscriptions: subscriptions ?? [{
      endpoint: 'https://push.example/one',
      expirationTime: null,
      keys: { p256dh: 'p', auth: 'a' },
    }],
  }
  return {
    get() { return structuredClone(state) },
    update(mutator) { mutator(state); return structuredClone(state) },
  }
}

function setup(options = {}) {
  const handlers = new Map()
  const removed = []
  const ctx = {
    on(name, handler) {
      handlers.set(name, handler)
      return () => { removed.push(name) }
    },
  }
  const calls = []
  const push = {
    async notifyAll(payload) {
      calls.push(payload)
      return { sent: 1, removed: 0, failed: 0 }
    },
  }
  const store = options.store ?? makeStore(options.storeOptions)
  const resolverCalls = []
  const dispose = installNotifications({
    ctx,
    push,
    store,
    logger: { warn: () => {} },
    resolveTitle: options.resolveTitle ?? ((sessionId) => {
      resolverCalls.push(sessionId)
      return `title-${sessionId}`
    }),
  })
  return { handlers, calls, store, dispose, removed, resolverCalls }
}

const flush = () => new Promise(resolve => setTimeout(resolve, 0))

test('approval notifies without request details and still asks next', async () => {
  const { handlers, calls } = setup()
  let nextCalled = 0
  const outcome = handlers.get('approval/request')({
    agent: { id: 's1' },
    toolName: 'SECRET_TOOL',
    reason: 'SECRET_REASON',
    displayReason: { en: 'SECRET_DISPLAY' },
  }, () => {
    nextCalled += 1
    return Promise.resolve('allowed-once')
  })
  assert.equal(nextCalled, 1)
  assert.equal(await outcome, 'allowed-once')
  await flush()
  assert.equal(calls.length, 1)
  assert.equal(calls[0].title, 'title-s1')
  assert.equal(calls[0].body, '需要审批')
  assert.equal(calls[0].tag, 'harness-s1')
  assert.equal(calls[0].data.sessionId, 's1')
  assert.equal(calls[0].data.kind, 'harness')
  assert.equal(calls[0].data.status, 'approval')
  assert.equal(typeof calls[0].data.at, 'number')
  assert.equal(JSON.stringify(calls[0]).includes('SECRET'), false)
})

test('user questions notify and still ask next', async () => {
  const { handlers, calls } = setup()
  const outcome = handlers.get('user-questions/request')({
    agent: { id: 's2' },
    questions: [{ id: 'q1', question: 'SECRET_QUESTION', options: [] }],
  }, () => Promise.resolve({ answers: [{ id: 'q1', selected: [] }] }))
  assert.deepEqual(await outcome, { answers: [{ id: 'q1', selected: [] }] })
  await flush()
  assert.equal(calls.length, 1)
  assert.equal(calls[0].body, '需要你回答')
  assert.equal(calls[0].data.status, 'question')
  assert.equal(calls[0].title, 'title-s2')
  assert.equal(JSON.stringify(calls[0]).includes('SECRET'), false)
})

test('notifications respect the master switch and subscribe list', async () => {
  const disabled = setup({ storeOptions: { notifier: false } })
  disabled.handlers.get('approval/request')({ agent: { id: 's1' } }, () => Promise.resolve('allowed-once'))
  await flush()
  assert.equal(disabled.calls.length, 0)

  const empty = setup({ storeOptions: { subscriptions: [] } })
  empty.handlers.get('approval/request')({ agent: { id: 's1' } }, () => Promise.resolve('allowed-once'))
  await flush()
  assert.equal(empty.calls.length, 0)
})

test('turn end notifies only for completed, error, and max-tokens without duplicates', async () => {
  const { handlers, calls } = setup()
  const session = { id: 's3', header: {} }
  const handler = handlers.get('session/event')
  handler(session, { type: 'turn/end', data: { turn: 1, reason: { kind: 'aborted', reason: { kind: 'user' } } } })
  handler(session, { type: 'turn/end', data: { turn: 2, reason: { kind: 'forked' } } })
  await flush()
  assert.equal(calls.length, 0)

  handler(session, { type: 'turn/end', data: { turn: 3, reason: { kind: 'completed' } } })
  handler(session, { type: 'turn/end', data: { turn: 3, reason: { kind: 'completed' } } })
  await flush()
  assert.equal(calls.length, 1)
  assert.equal(calls[0].body, '回合已完成')
  assert.equal(calls[0].data.status, 'completed')
  assert.equal(calls[0].title, 'title-s3')

  handler(session, { type: 'turn/end', data: { turn: 4, reason: { kind: 'max-tokens' } } })
  await flush()
  assert.equal(calls.length, 2)
  assert.equal(calls[1].data.status, 'max-tokens')

  handler(session, { type: 'turn/end', data: { turn: 5, reason: { kind: 'error', error: { message: 'SECRET_ERROR' } } } })
  await flush()
  assert.equal(calls.length, 3)
  assert.equal(calls[2].body, '回合出错')
  assert.equal(JSON.stringify(calls[2]).includes('SECRET_ERROR'), false)
})

test('agent errors share a short error cooldown with turn errors', async () => {
  const { handlers, calls } = setup()
  const session = { id: 's4', header: {} }
  handlers.get('agent/error')({ agent: { id: 's4' }, turn: 1, step: 1, error: new Error('SECRET_ERROR') })
  await flush()
  assert.equal(calls.length, 1)
  assert.equal(calls[0].body, '任务出错')
  assert.equal(JSON.stringify(calls[0]).includes('SECRET_ERROR'), false)

  handlers.get('session/event')(session, { type: 'turn/end', data: { turn: 1, reason: { kind: 'error', error: { message: 'SECRET_ERROR' } } } })
  await flush()
  assert.equal(calls.length, 1, 'turn/end error is deduped after agent/error')

  handlers.get('session/event')(session, { type: 'turn/end', data: { turn: 2, reason: { kind: 'completed' } } })
  await flush()
  assert.equal(calls.length, 2)
})

test('title resolution failures fall back to Harness', async () => {
  const { handlers, calls } = setup({ resolveTitle: () => { throw new Error('title failed') } })
  handlers.get('approval/request')({ agent: { id: 's5' } }, () => Promise.resolve('allowed-once'))
  await flush()
  assert.equal(calls.length, 1)
  assert.equal(calls[0].title, 'Harness')
})

test('createNotifier checks the switch and subscriptions; dispose removes listeners', async () => {
  const store = makeStore()
  const calls = []
  const push = { notifyAll: async payload => { calls.push(payload); return { sent: 1, removed: 0, failed: 0 } } }
  const notify = createNotifier({ store, push, logger: { warn: () => {} } })
  assert.equal((await notify({ title: 'x' })).sent, 1)
  store.update(state => { state.subscriptions = [] })
  assert.equal((await notify({ title: 'x' })).skipped, 'no-subscriptions')
  store.update(state => { state.subscriptions = [{ endpoint: 'https://push.example/x', keys: { p256dh: 'p', auth: 'a' } }]; state.settings.notifier = false })
  assert.equal((await notify({ title: 'x' })).skipped, 'disabled')
  assert.equal(calls.length, 1)

  const { handlers, dispose, removed } = setup()
  assert.ok(handlers.size >= 4)
  dispose()
  assert.deepEqual(removed.sort(), ['agent/error', 'approval/request', 'session/event', 'user-questions/request'])
})
