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
  assert.deepEqual(initial.body.settings, {
    keepAwake: true,
    notifier: true,
    zcodeOfficialRemoteUrl: '',
  })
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

test('settings API stores, validates, and clears the ZCode official remote URL', async (t) => {
  const context = setup(t)
  const { call, store } = context
  const initialRefresh = context.refreshed
  const url = 'https://zcode.example/remote?token=abc'

  const updated = await call({
    method: 'PATCH',
    body: { zcodeOfficialRemoteUrl: `  ${url}  ` },
  })
  assert.equal(updated.status, 200)
  assert.equal(updated.body.settings.zcodeOfficialRemoteUrl, url)
  assert.equal(store.get().settings.zcodeOfficialRemoteUrl, url)
  assert.equal(context.refreshed, initialRefresh, 'URL updates should not restart keep-awake')

  const cleared = await call({ method: 'PATCH', body: { zcodeOfficialRemoteUrl: '' } })
  assert.equal(cleared.status, 200)
  assert.equal(cleared.body.settings.zcodeOfficialRemoteUrl, '')

  const invalid = [
    'http://zcode.example/remote',
    'javascript:alert(1)',
    'not a url',
    'https://user:pass@zcode.example/remote',
    `https://zcode.example/${'a'.repeat(2100)}`,
    42,
    null,
  ]
  for (const value of invalid) {
    const result = await call({ method: 'PATCH', body: { zcodeOfficialRemoteUrl: value } })
    assert.equal(result.status, 400, `expected rejection for ${String(value)}`)
  }
  assert.equal(store.get().settings.zcodeOfficialRemoteUrl, '')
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

test('phone ZCode task API exposes workspaces and tasks and validates actions', async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mobile-companion-phone-zcode-api-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  const store = createStore({ dir, logger: { warn: () => {} } })
  const calls = []
  let available = true
  const task = {
    id: 'phone-1',
    title: 'Phone task',
    status: 'idle',
    messages: [],
    pendingPermissions: [],
    pendingUserInputs: [],
  }
  const workspaces = [{ label: 'Alpha', path: '/work/a', source: 'dsh' }]
  const zcodeTasks = {
    available: () => available,
    unavailableReason: 'ZCode CLI 不可用',
    list: () => { calls.push(['list']); return [task] },
    get: async id => {
      calls.push(['get', id])
      if (id !== task.id) throw Object.assign(new Error('ZCode 任务不存在或已过期。'), { code: 'ZCODE_TASK_NOT_FOUND' })
      return task
    },
    create: async body => {
      calls.push(['create', body])
      if (body?.workspacePath === 'missing') {
        throw Object.assign(new Error('所选工作区已不存在，请刷新后重试。'), { code: 'ZCODE_TASK_INVALID' })
      }
      if (body?.workspacePath === 'busy') {
        throw Object.assign(new Error('ZCode 无法使用当前账号模型。请先完成 zcode login。'), { code: 'ZCODE_TASK_BACKEND' })
      }
      return task
    },
    send: async (id, content) => { calls.push(['send', id, content]); return task },
    stop: async id => { calls.push(['stop', id]); return task },
    answerPermission: async (id, body) => { calls.push(['permission', id, body]); return task },
    answerUserInput: async (id, body) => { calls.push(['userInput', id, body]); return task },
    listWorkspaces: async () => { calls.push(['workspaces']); return workspaces },
  }
  const api = createApi({
    store,
    bridge: { status: () => ({ listening: true, port: 17861 }) },
    zcodeTasks,
  })
  const owner = { principal: { kind: 'owner' } }
  const call = (pathname, method = 'GET', body, peer = owner) => api.handle({
    method,
    pathname,
    query: new URLSearchParams(),
    body,
    peer,
  })

  const list = await call('/mobile/api/zcode/tasks')
  assert.equal(list.status, 200)
  assert.deepEqual(list.body, { available: true, tasks: [task] })
  assert.deepEqual(calls.at(-1), ['list'])

  const workspaceList = await call('/mobile/api/zcode/workspaces')
  assert.equal(workspaceList.status, 200)
  assert.deepEqual(workspaceList.body, { available: true, workspaces })
  assert.deepEqual(calls.at(-1), ['workspaces'])

  const detail = await call('/mobile/api/zcode/tasks/phone-1')
  assert.equal(detail.status, 200)
  assert.deepEqual(detail.body, { available: true, task })
  assert.equal((await call('/mobile/api/zcode/tasks/missing')).status, 404)

  const created = await call('/mobile/api/zcode/tasks', 'POST', { workspacePath: '/work/a', mode: 'build' })
  assert.equal(created.status, 200)
  assert.deepEqual(created.body, { task })
  assert.deepEqual(calls.at(-1), ['create', { workspacePath: '/work/a', mode: 'build' }])
  assert.equal((await call('/mobile/api/zcode/tasks', 'POST', { workspacePath: 'missing' })).status, 400)
  const backendError = await call('/mobile/api/zcode/tasks', 'POST', { workspacePath: 'busy' })
  assert.equal(backendError.status, 503)
  assert.match(backendError.body.error, /zcode login/i)

  assert.equal((await call('/mobile/api/zcode/tasks/phone-1/input', 'POST', { content: 'hello' })).status, 200)
  assert.deepEqual(calls.at(-1), ['send', 'phone-1', 'hello'])
  assert.equal((await call('/mobile/api/zcode/tasks/phone-1/stop', 'POST', {})).status, 200)
  assert.deepEqual(calls.at(-1), ['stop', 'phone-1'])
  const permissionBody = { requestId: 'perm-1', optionId: 'allow' }
  assert.equal((await call('/mobile/api/zcode/tasks/phone-1/permission', 'POST', permissionBody)).status, 200)
  assert.deepEqual(calls.at(-1), ['permission', 'phone-1', permissionBody])
  const inputBody = { requestId: 'input-1', action: 'accept', content: { answer: 'A' } }
  assert.equal((await call('/mobile/api/zcode/tasks/phone-1/user-input', 'POST', inputBody)).status, 200)
  assert.deepEqual(calls.at(-1), ['userInput', 'phone-1', inputBody])

  assert.equal((await call('/mobile/api/zcode/tasks', 'DELETE')).status, 405)
  assert.equal((await call('/mobile/api/zcode/workspaces', 'POST')).status, 405)
  assert.equal((await call('/mobile/api/zcode/tasks/phone-1', 'POST')).status, 405)
  assert.equal((await call('/mobile/api/zcode/tasks/phone-1/input', 'GET')).status, 405)
  assert.equal((await call('/mobile/api/zcode/tasks/phone-1/unknown', 'POST')).status, 404)
  assert.equal((await call('/mobile/api/zcode/tasks/phone-1/input/extra', 'POST')).status, 404)
  assert.equal((await call('/mobile/api/zcode/tasks/')).status, 400)
  assert.equal((await call('/mobile/api/zcode/tasks', 'GET', undefined, { principal: { kind: 'guest' } })).status, 403)
  assert.equal((await call('/mobile/api/zcode/tasks', 'GET', undefined, null)).status, 401)

  available = false
  assert.deepEqual((await call('/mobile/api/zcode/tasks')).body, {
    available: false,
    tasks: [task],
    error: 'ZCode CLI 不可用',
  })
  assert.deepEqual((await call('/mobile/api/zcode/workspaces')).body, {
    available: false,
    workspaces,
    error: 'ZCode CLI 不可用',
  })
  assert.deepEqual((await call('/mobile/api/zcode/tasks/phone-1')).body, {
    available: false,
    error: 'ZCode CLI 不可用',
  })
  const unavailableCreate = await call('/mobile/api/zcode/tasks', 'POST', { workspacePath: '/work/a' })
  assert.equal(unavailableCreate.status, 503)
  assert.equal(unavailableCreate.body.error, 'ZCode CLI 不可用')

  const noManager = createApi({ store, bridge: { status: () => ({ listening: true, port: 17861 }) } })
  const noManagerList = await noManager.handle({
    method: 'GET',
    pathname: '/mobile/api/zcode/tasks',
    query: new URLSearchParams(),
    peer: owner,
  })
  assert.equal(noManagerList.status, 200)
  assert.equal(noManagerList.body.available, false)
  const noManagerCreate = await noManager.handle({
    method: 'POST',
    pathname: '/mobile/api/zcode/tasks',
    query: new URLSearchParams(),
    body: { workspacePath: '/work/a' },
    peer: owner,
  })
  assert.equal(noManagerCreate.status, 503)
})
