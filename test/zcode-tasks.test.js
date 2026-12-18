import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {
  createTaskManager,
  normalizeSessionMessages,
  resolveZcodeRuntime,
} from '../src/host/zcode-tasks.js'

const quietLogger = { debug() {}, info() {}, warn() {}, error() {} }
const workspace = { label: 'Alpha', path: '/tmp/alpha', source: 'dsh' }
const model = { providerId: 'account:test', modelId: 'GLM-Test' }

function tick() {
  return new Promise(resolve => setImmediate(resolve))
}

function fakeProtocolClient(sessionId) {
  const client = {
    sessionId,
    requests: [],
    handlers: {},
    disposed: false,
    messages: [],
    title: '',
    createError: null,
    readError: null,
    model: null,
    workspacePath: '',
    mode: 'build',
    snapshot() {
      return {
        protocol: { name: 'ZCode Protocol', version: 1 },
        session: {
          sessionId: client.sessionId,
          title: client.title,
          status: 'idle',
          mode: client.mode,
          workspace: { workspacePath: client.workspacePath, workspaceKey: client.workspacePath },
          createdAt: 1700000000000,
          updatedAt: 1700000000000,
          ...(client.model ? { model: client.model } : {}),
        },
        messages: client.messages,
      }
    },
    onRequest(handler) { client.handlers.onRequest = handler },
    onNotification(handler) { client.handlers.onNotification = handler },
    onExit(handler) { client.handlers.onExit = handler },
    async request(method, params, options) {
      client.requests.push({ method, params, options })
      if (method === 'runtime/capabilities') return { independentPlanState: true }
      if (method === 'session/create') {
        if (client.createError) throw client.createError
        client.workspacePath = params.workspace.workspacePath
        client.mode = params.mode
        client.model = params.model ?? null
        return client.snapshot()
      }
      if (method === 'session/subscribe') {
        return { sessionId: params.sessionId, eventSeq: 0, events: [], snapshot: client.snapshot() }
      }
      if (method === 'session/read') {
        if (client.readError) throw client.readError
        return client.snapshot()
      }
      if (method === 'session/send') {
        return { accepted: true, sessionId: params.sessionId, stateRevision: 1 }
      }
      if (method === 'session/stop') return {}
      throw new Error(`unexpected request method: ${method}`)
    },
    dispose() { client.disposed = true },
    emitNotification(params) {
      return client.handlers.onNotification?.({
        method: 'session/event',
        params: { sessionId: client.sessionId, ...params },
      })
    },
    emitServerRequest(message) {
      return client.handlers.onRequest?.(message)
    },
    emitExit(info) {
      return client.handlers.onExit?.(info)
    },
  }
  return client
}

function makeHarness({ configureClient, workspaces, available = true, resolvedModel = model } = {}) {
  const clients = []
  const notifications = []
  let count = 0
  const manager = createTaskManager({
    protocolFactory: () => {
      const client = fakeProtocolClient(`sess_${++count}`)
      configureClient?.(client)
      clients.push(client)
      return client
    },
    workspaces: workspaces ?? (async () => [workspace]),
    notify: payload => {
      notifications.push(payload)
      return Promise.resolve({ sent: 1 })
    },
    logger: quietLogger,
    resolveModel: async () => resolvedModel,
    available,
    unavailableReason: available ? null : 'ZCode CLI 不可用',
  })
  return { manager, clients, notifications }
}

test('create subscribes to a phone task and lists it with normalized workspaces', async () => {
  const harness = makeHarness()
  try {
    const detail = await harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' })
    assert.equal(detail.id, 'sess_1')
    assert.equal(detail.status, 'idle')
    assert.equal(detail.title, '')
    assert.equal(detail.model, 'account:test/GLM-Test')
    assert.deepEqual(detail.messages, [])
    assert.deepEqual(detail.pendingPermissions, [])
    assert.deepEqual(detail.pendingUserInputs, [])

    const client = harness.clients[0]
    assert.deepEqual(client.requests.map(request => request.method), [
      'runtime/capabilities',
      'session/create',
      'session/subscribe',
    ])
    const create = client.requests[1].params
    assert.deepEqual(create.workspace, { workspacePath: '/tmp/alpha', workspaceKey: '/tmp/alpha' })
    assert.equal(create.mode, 'build')
    assert.deepEqual(create.model, model)
    assert.equal(Object.hasOwn(create, 'sessionId'), false)
    assert.equal(client.requests[2].params.deliveryKind, 'web-remote-replayable')
    assert.equal(client.requests[2].params.includeSnapshot, true)

    const listed = harness.manager.list()
    assert.equal(listed.length, 1)
    assert.equal(listed[0].id, 'sess_1')
    assert.equal(listed[0].status, 'idle')
    assert.equal(listed[0].workspacePath, '/tmp/alpha')
    assert.equal(Object.hasOwn(listed[0], 'messages'), false)
    assert.deepEqual(await harness.manager.listWorkspaces(), [
      { label: 'Alpha', path: '/tmp/alpha', source: 'dsh' },
    ])
  } finally {
    harness.manager.dispose()
  }
})

test('create reports a missing inherited model instead of starting without one', async () => {
  const harness = makeHarness({ resolvedModel: null })
  try {
    await assert.rejects(
      harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' }),
      error => error.code === 'ZCODE_TASK_MODEL_REQUIRED' && /ZCode 模型/.test(error.message),
    )
    assert.equal(harness.clients.length, 0)
  } finally {
    harness.manager.dispose()
  }
})

test('validates allowed workspaces and modes before starting a server', async () => {
  const harness = makeHarness()
  try {
    await assert.rejects(
      harness.manager.create({ workspacePath: '/tmp/elsewhere', mode: 'build' }),
      error => error.code === 'ZCODE_TASK_INVALID',
    )
    await assert.rejects(
      harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'auto' }),
      error => error.code === 'ZCODE_TASK_INVALID',
    )
    assert.equal(harness.clients.length, 0)
  } finally {
    harness.manager.dispose()
  }

  const unavailable = makeHarness({ available: false })
  try {
    assert.equal(unavailable.manager.available(), false)
    await assert.rejects(
      unavailable.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' }),
      error => error.code === 'ZCODE_TASK_UNAVAILABLE',
    )
    assert.equal(unavailable.clients.length, 0)
  } finally {
    unavailable.manager.dispose()
  }
})

test('reports the ZCode Host provider-auth limitation for provider-registry failures', async () => {
  const harness = makeHarness({
    configureClient: client => {
      client.createError = Object.assign(
        new Error('Provider Registry 中不存在 Model: account:bigmodel-individual-coding-plan/GLM-5.3-Flash'),
        { code: -32603 },
      )
    },
  })
  try {
    await assert.rejects(
      harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' }),
      error => error.code === 'ZCODE_TASK_BACKEND'
        && /ZCode Desktop Host/.test(error.message)
        && !/运行 `zcode login`/.test(error.message),
    )
    assert.equal(harness.manager.list().length, 0)
    assert.equal(harness.clients[0].disposed, true)
  } finally {
    harness.manager.dispose()
  }
})

test('sends an initial message, transitions through a turn, and notifies once', async () => {
  const harness = makeHarness()
  try {
    const { id } = await harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' })
    const client = harness.clients[0]
    const running = await harness.manager.send(id, 'hello')
    assert.equal(running.status, 'running')
    assert.equal(running.title, 'hello')
    assert.equal(running.canSend, false)
    assert.equal(running.canStop, true)
    const send = client.requests.find(request => request.method === 'session/send')
    assert.deepEqual(send.params, {
      sessionId: id,
      content: 'hello',
      modelSelection: model,
    })
    await assert.rejects(
      harness.manager.send(id, 'while running'),
      error => error.code === 'ZCODE_TASK_CONFLICT',
    )

    client.emitNotification({ type: 'turn.started', turnId: 'turn-1', seq: 1 })
    client.emitNotification({ type: 'session.titleUpdated', payload: { title: 'Generated title' }, seq: 2 })
    const named = await harness.manager.get(id)
    assert.equal(named.title, 'Generated title')

    client.emitNotification({ type: 'turn.completed', turnId: 'turn-1', seq: 3, payload: { resultType: 'success' } })
    const done = await harness.manager.get(id)
    assert.equal(done.status, 'completed')
    assert.equal(done.canSend, true)
    assert.equal(done.canStop, false)
    assert.equal(harness.notifications.length, 1)
    assert.match(harness.notifications[0].body, /完成/)
    assert.equal(harness.notifications[0].title, 'Generated title')
    assert.equal(harness.notifications[0].data.taskId, id)
  } finally {
    harness.manager.dispose()
  }
})

test('shows a permission request and only returns the selected server option after the user answers', async () => {
  const harness = makeHarness()
  try {
    const { id } = await harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' })
    const client = harness.clients[0]
    await harness.manager.send(id, 'run something')
    client.emitNotification({ type: 'turn.started', turnId: 'turn-1', seq: 1 })

    let settled = false
    const answer = client.emitServerRequest({
      id: 101,
      method: 'interaction/requestPermission',
      params: {
        requestId: 'perm-1',
        sessionId: id,
        toolCallId: 'call-1',
        toolName: 'bash',
        riskLevel: 'low',
        reason: 'Run a command',
        input: { command: 'ls' },
        options: [
          { optionId: 'allow_once', kind: 'allow_once', name: 'Allow once', response: { decision: 'allow', reason: 'Approved once' } },
          { optionId: 'deny', kind: 'deny', name: 'Deny', response: { decision: 'deny' } },
        ],
      },
    })
    answer.then(() => { settled = true })
    await tick()
    assert.equal(settled, false)

    const waiting = await harness.manager.get(id)
    assert.equal(waiting.status, 'waiting')
    assert.equal(waiting.pendingPermissions.length, 1)
    const [permission] = waiting.pendingPermissions
    assert.equal(permission.requestId, 'perm-1')
    assert.equal(permission.toolName, 'bash')
    assert.equal(permission.options.length, 2)
    assert.equal(Object.hasOwn(permission.options[0], 'response'), false)
    assert.equal(harness.notifications.length, 1)
    assert.match(harness.notifications[0].body, /审批/)
    assert.equal(harness.notifications[0].data.status, 'waiting')
    assert.equal(harness.notifications[0].data.attention, 'permission')
    const duplicate = client.emitServerRequest({
      id: 102,
      method: 'interaction/requestPermission',
      params: {
        requestId: 'perm-1',
        toolName: 'bash',
        options: [{ optionId: 'allow_once', name: 'Allow', response: { decision: 'allow' } }],
      },
    })
    await assert.rejects(duplicate, /already pending/)
    assert.equal(harness.notifications.length, 1)

    const answered = await harness.manager.answerPermission(id, {
      requestId: 'perm-1',
      optionId: 'allow_once',
    })
    assert.equal(answered.pendingPermissions.length, 0)
    assert.equal(answered.status, 'running')
    assert.deepEqual(await answer, { decision: 'allow', reason: 'Approved once' })
    assert.equal(settled, true)
  } finally {
    harness.manager.dispose()
  }
})

test('shows a user-input request and returns the selected action with content', async () => {
  const harness = makeHarness()
  try {
    const { id } = await harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' })
    const client = harness.clients[0]
    await harness.manager.send(id, 'ask me')
    client.emitNotification({ type: 'turn.started', turnId: 'turn-1', seq: 1 })

    const answer = client.emitServerRequest({
      id: 102,
      method: 'interaction/requestUserInput',
      params: {
        requestId: 'input-1',
        sessionId: id,
        prompt: 'Pick one',
        questions: [{ question: 'Which?', options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }] }],
      },
    })
    await tick()
    const waiting = await harness.manager.get(id)
    assert.equal(waiting.status, 'waiting')
    assert.equal(waiting.pendingUserInputs.length, 1)
    assert.equal(waiting.pendingUserInputs[0].prompt, 'Pick one')
    assert.equal(harness.notifications.length, 1)
    assert.match(harness.notifications[0].body, /回答/)
    assert.equal(harness.notifications[0].data.attention, 'question')

    const answered = await harness.manager.answerUserInput(id, {
      requestId: 'input-1',
      action: 'accept',
      content: { answer: 'A' },
    })
    assert.equal(answered.pendingUserInputs.length, 0)
    assert.equal(answered.status, 'running')
    assert.deepEqual(await answer, { action: 'accept', content: { answer: 'A' } })
  } finally {
    harness.manager.dispose()
  }
})

test('answers runtime preferences itself but reports unsupported server requests as JSON-RPC errors', async () => {
  const harness = makeHarness()
  try {
    const { id } = await harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' })
    const client = harness.clients[0]
    const preferences = await client.emitServerRequest({
      id: 201,
      method: 'session/requestRuntimePreferences',
      params: { sessionId: id, scope: 'runtime-materialization' },
    })
    assert.equal(preferences.nativeSearchEnhancementsEnabled, true)
    assert.equal(preferences.memoryEnabled, false)
    assert.equal(preferences.askUserQuestionAutoResolutionEnabled, false)
    assert.equal(preferences.modelContextBudgetStrategy, 'preflight-v1')

    const headers = await client.emitServerRequest({
      id: 202,
      method: 'interaction/requestProviderRuntimeHeaders',
      params: { sessionId: id, providerId: 'account:test' },
    })
    assert.equal(headers.headersApplied, false)
    assert.match(headers.errorMessage, /ZCode Desktop Host/)

    await assert.rejects(
      client.emitServerRequest({ id: 203, method: 'unknown/method', params: {} }),
      error => error.code === -32601,
    )
  } finally {
    harness.manager.dispose()
  }
})

test('marks the task failed and clears pending interactions when the server exits', async () => {
  const harness = makeHarness()
  try {
    const { id } = await harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' })
    const client = harness.clients[0]
    await harness.manager.send(id, 'run')
    client.emitNotification({ type: 'turn.started', turnId: 'turn-1', seq: 1 })
    const pending = client.emitServerRequest({
      id: 301,
      method: 'interaction/requestPermission',
      params: {
        requestId: 'perm-exit',
        toolName: 'bash',
        options: [
          { optionId: 'allow', name: 'Allow', response: { decision: 'allow' } },
        ],
      },
    })
    let pendingResolved = false
    pending.then(() => { pendingResolved = true })
    await tick()

    client.emitExit({ code: 1, signal: null, stderr: 'server died' })
    await tick()
    const failed = await harness.manager.get(id)
    assert.equal(failed.status, 'error')
    assert.match(failed.error, /ZCode App Server/)
    assert.equal(failed.protocolClosed, true)
    assert.equal(failed.canSend, false)
    assert.equal(failed.pendingPermissions.length, 0)
    assert.equal(pendingResolved, false)
    assert.equal(harness.notifications.length, 2)
    assert.match(harness.notifications[0].body, /审批/)
    assert.match(harness.notifications[1].body, /出错/)
    await assert.rejects(
      harness.manager.send(id, 'after exit'),
      error => error.code === 'ZCODE_TASK_CONFLICT',
    )
  } finally {
    harness.manager.dispose()
  }
})

test('stops a running task and suppresses the completion notification for a user stop', async () => {
  const harness = makeHarness()
  try {
    const { id } = await harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' })
    const client = harness.clients[0]
    await harness.manager.send(id, 'long task')
    client.emitNotification({ type: 'turn.started', turnId: 'turn-1', seq: 1 })

    const stopped = await harness.manager.stop(id)
    assert.equal(client.requests.some(request => request.method === 'session/stop'), true)
    assert.equal(stopped.status, 'running')
    client.emitNotification({ type: 'turn.completed', turnId: 'turn-1', seq: 2, payload: { resultType: 'cancelled' } })
    const cancelled = await harness.manager.get(id)
    assert.equal(cancelled.status, 'cancelled')
    assert.equal(cancelled.canSend, true)
    assert.equal(harness.notifications.length, 0)
  } finally {
    harness.manager.dispose()
  }
})

test('keeps a user stop silent when the app server closes the session or exits', async () => {
  for (const ending of ['session', 'process']) {
    const harness = makeHarness()
    try {
      const { id } = await harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' })
      const client = harness.clients[0]
      await harness.manager.send(id, 'run')
      client.emitNotification({ type: 'turn.started', turnId: 'turn-1', seq: 1 })
      await harness.manager.stop(id)
      if (ending === 'session') {
        client.emitNotification({ type: 'session.closed', payload: { reason: 'cancelled' }, seq: 2 })
      } else {
        client.emitExit({ code: 0, signal: null, stderr: '' })
      }
      await tick()
      const stopped = await harness.manager.get(id)
      assert.equal(stopped.status, 'cancelled')
      assert.equal(stopped.error, null)
      assert.equal(harness.notifications.length, 0)
    } finally {
      harness.manager.dispose()
    }
  }
})

test('keeps a terminal turn state when turn events arrive before the send response', async () => {
  const releases = []
  const harness = makeHarness({
    configureClient: client => {
      const original = client.request.bind(client)
      client.request = async (method, params, options) => {
        if (method === 'session/send') {
          client.requests.push({ method, params, options })
          await new Promise(resolve => releases.push(resolve))
          return { accepted: true, sessionId: params.sessionId, stateRevision: 1 }
        }
        return original(method, params, options)
      }
    },
  })
  try {
    const { id } = await harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' })
    const client = harness.clients[0]
    const sending = harness.manager.send(id, 'fast')
    await tick()
    assert.equal(releases.length, 1)
    client.emitNotification({ type: 'turn.started', turnId: 'turn-1', seq: 1 })
    client.emitNotification({ type: 'turn.completed', turnId: 'turn-1', seq: 2, payload: { resultType: 'success' } })
    releases.shift()()
    await sending
    const finished = await harness.manager.get(id)
    assert.equal(finished.status, 'completed')
    assert.equal(finished.canSend, true)
    assert.equal(harness.notifications.length, 1)
    assert.match(harness.notifications[0].body, /完成/)
  } finally {
    harness.manager.dispose()
  }
})

test('applies a user stop even when turn completion arrives before the stop response', async () => {
  const releases = []
  const harness = makeHarness({
    configureClient: client => {
      const original = client.request.bind(client)
      client.request = async (method, params, options) => {
        if (method === 'session/stop') {
          client.requests.push({ method, params, options })
          await new Promise(resolve => releases.push(resolve))
          return {}
        }
        return original(method, params, options)
      }
    },
  })
  try {
    const { id } = await harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' })
    const client = harness.clients[0]
    await harness.manager.send(id, 'long task')
    client.emitNotification({ type: 'turn.started', turnId: 'turn-1', seq: 1 })
    const stopping = harness.manager.stop(id)
    await tick()
    assert.equal(releases.length, 1)
    client.emitNotification({ type: 'turn.completed', turnId: 'turn-1', seq: 2, payload: { resultType: 'success' } })
    releases.shift()()
    await stopping
    const stopped = await harness.manager.get(id)
    assert.equal(stopped.status, 'cancelled')
    assert.equal(stopped.canSend, true)
    assert.equal(harness.notifications.length, 0)
  } finally {
    harness.manager.dispose()
  }
})

test('marks the task failed and closes the server when the server closes the session', async () => {
  const harness = makeHarness()
  try {
    const { id } = await harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' })
    const client = harness.clients[0]
    await harness.manager.send(id, 'run')
    client.emitNotification({ type: 'turn.started', turnId: 'turn-1', seq: 1 })
    client.emitNotification({ type: 'session.closed', payload: { reason: 'shutdown' }, seq: 2 })
    const closed = await harness.manager.get(id)
    assert.equal(closed.status, 'error')
    assert.equal(closed.protocolClosed, true)
    assert.equal(client.disposed, true)
    assert.match(closed.error, /shutdown/)
    assert.equal(harness.notifications.length, 1)
    assert.match(harness.notifications[0].body, /出错/)
  } finally {
    harness.manager.dispose()
  }
})

test('normalizes app-server messages into the mobile transcript block shape', () => {
  const messages = normalizeSessionMessages([
    {
      info: { messageId: 'msg-user', role: 'user', time: { created: 1000 } },
      parts: [{ type: 'text', text: 'Hello' }],
    },
    {
      info: {
        messageId: 'msg-assistant',
        role: 'assistant',
        time: { created: 2000 },
        error: { type: 'provider', message: 'boom' },
      },
      parts: [
        { type: 'reasoning', text: 'thinking' },
        { type: 'text', text: 'Answer' },
        {
          type: 'tool',
          callId: 'call-1',
          tool: 'bash',
          state: {
            status: 'completed',
            title: 'Run ls',
            input: 'ls -la',
            output: 'file.txt',
          },
        },
        { type: 'unknown-part', text: 'ignored' },
      ],
    },
  ])
  assert.equal(messages.length, 2)
  assert.deepEqual(messages[0], {
    id: 'msg-user',
    role: 'user',
    ts: 1000,
    blocks: [{ type: 'text', text: 'Hello' }],
  })
  assert.equal(messages[1].id, 'msg-assistant')
  assert.equal(messages[1].ts, 2000)
  assert.deepEqual(messages[1].blocks, [
    { type: 'reasoning', text: 'thinking' },
    { type: 'text', text: 'Answer' },
    {
      type: 'tool',
      name: 'bash',
      callId: 'call-1',
      status: 'completed',
      title: 'Run ls',
      input: 'ls -la',
      output: 'file.txt',
    },
    { type: 'error', name: 'provider', message: 'boom' },
  ])
})

test('keeps the cached transcript and reports a sync error when a detail read fails', async () => {
  const harness = makeHarness()
  try {
    const { id } = await harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' })
    const client = harness.clients[0]
    client.messages = [
      {
        info: { messageId: 'm1', role: 'user', time: { created: 1000 } },
        parts: [{ type: 'text', text: 'cached' }],
      },
    ]
    const first = await harness.manager.get(id)
    assert.equal(first.messages.length, 1)
    assert.equal(first.syncError, null)

    client.readError = new Error('database busy')
    const stale = await harness.manager.get(id)
    assert.equal(stale.messages.length, 1)
    assert.equal(stale.messages[0].blocks[0].text, 'cached')
    assert.match(stale.syncError, /database busy/)

    client.readError = null
    const fresh = await harness.manager.get(id)
    assert.equal(fresh.syncError, null)
  } finally {
    harness.manager.dispose()
  }
})

test('dispose closes protocol clients without notifying', async () => {
  const harness = makeHarness()
  await harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' })
  harness.manager.dispose()
  assert.equal(harness.clients[0].disposed, true)
  assert.equal(harness.notifications.length, 0)
  await assert.rejects(
    harness.manager.create({ workspacePath: '/tmp/alpha', mode: 'build' }),
    error => error.code === 'ZCODE_TASK_UNAVAILABLE',
  )
})

test('resolves the ZCode app runtime and the same provider environment used by the CLI login', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-zcode-runtime-'))
  try {
    const app = path.join(temp, 'ZCode.app')
    const cli = path.join(app, 'Contents', 'Resources', 'glm', 'zcode.cjs')
    const runtime = path.join(app, 'Contents', 'Frameworks', 'ZCode Helper.app', 'Contents', 'MacOS', 'ZCode Helper')
    const bundled = path.join(app, 'Contents', 'Resources', 'config', 'provider', 'zcode-builtin.json')
    const active = path.join(
      temp, 'zcode', 'v2', 'runtime', 'provider', 'darwin-aarch64', '3.15.3', 'endpoint-test', 'zcode-builtin.json',
    )
    const personal = path.join(temp, 'zcode', 'v2', 'provider_config.json')
    for (const file of [cli, runtime, bundled, active, personal]) {
      fs.mkdirSync(path.dirname(file), { recursive: true })
      fs.writeFileSync(file, '{}')
    }
    const config = { zcodeApp: app, zcodeRoot: path.join(temp, 'zcode') }
    const resolved = resolveZcodeRuntime({ config, env: { HOME: temp } })
    assert.equal(resolved.available, true)
    assert.equal(resolved.cliPath, cli)
    assert.equal(resolved.runtimePath, runtime)
    assert.equal(resolved.env.ZCODE_APP_VERSION, '3.15.3')
    assert.equal(resolved.env.ZCODE_BUILTIN_PROVIDER_CONFIG_FILE, active)
    assert.equal(resolved.env.ZCODE_BUILTIN_PROVIDER_BUNDLED_CONFIG_FILE, bundled)
    assert.equal(resolved.env.ZCODE_PERSONAL_PROVIDER_CONFIG_FILE, personal)
    assert.equal(resolved.env.ZCODE_BASE_URL, 'https://zcode.z.ai')

    fs.rmSync(cli)
    const missing = resolveZcodeRuntime({ config, env: { HOME: temp } })
    assert.equal(missing.available, false)
    assert.match(missing.unavailableReason, /ZCode/)
  } finally {
    fs.rmSync(temp, { recursive: true, force: true })
  }
})
