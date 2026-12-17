import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { EventEmitter } from 'node:events'
import { PassThrough } from 'node:stream'
import { createProtocolClient } from '../src/host/zcode-protocol.js'

const quietLogger = { debug() {}, info() {}, warn() {}, error() {} }

function fakeChild() {
  const child = new EventEmitter()
  child.stdin = new PassThrough()
  child.stdout = new PassThrough()
  child.stderr = new PassThrough()
  child.killed = false
  child.kill = () => {
    child.killed = true
    return true
  }
  return child
}

function collectLines(stream) {
  const lines = []
  let buffer = ''
  stream.setEncoding('utf8')
  stream.on('data', chunk => {
    buffer += chunk
    let index
    while ((index = buffer.indexOf('\n')) >= 0) {
      lines.push(buffer.slice(0, index))
      buffer = buffer.slice(index + 1)
    }
  })
  return lines
}

function flush() {
  return new Promise(resolve => setImmediate(resolve))
}

function deferred() {
  let resolve
  let reject
  const promise = new Promise((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

function makeClient(options = {}) {
  const child = fakeChild()
  const writes = collectLines(child.stdin)
  const exits = []
  const client = createProtocolClient({
    spawnChild: () => child,
    logger: quietLogger,
    requestTimeoutMs: 1000,
    ...options,
  })
  client.onExit(info => exits.push(info))
  return { child, writes, exits, client }
}

test('protocol client sends NDJSON requests and resolves split responses', async () => {
  const { child, writes, client } = makeClient()
  try {
    const pending = client.request('runtime/capabilities', {})
    await flush()
    assert.equal(writes.length, 1)
    const request = JSON.parse(writes[0])
    assert.equal(request.method, 'runtime/capabilities')
    assert.deepEqual(request.params, {})
    assert.equal(typeof request.id, 'number')

    child.stdout.write(`{"id":${request.id},"res`)
    await flush()
    child.stdout.write('ult":{"independentPlanState":true}}\n')
    assert.deepEqual(await pending, { independentPlanState: true })
  } finally {
    client.dispose()
  }
})

test('protocol client dispatches notifications and server requests', async () => {
  const { child, writes, client } = makeClient()
  const notifications = []
  const requests = []
  try {
    client.onNotification(message => notifications.push(message))
    client.onRequest(message => {
      requests.push(message)
      return { accepted: true }
    })
    child.stdout.write(`${JSON.stringify({ method: 'session/event', params: { type: 'turn.started' } })}\n`)
    child.stdout.write(`${JSON.stringify({ id: 17, method: 'interaction/requestUserInput', params: { prompt: 'x' } })}\n`)
    await flush()
    await flush()
    assert.equal(notifications.length, 1)
    assert.equal(notifications[0].params.type, 'turn.started')
    assert.equal(requests.length, 1)
    assert.equal(requests[0].method, 'interaction/requestUserInput')
    assert.equal(writes.length, 1)
    assert.deepEqual(JSON.parse(writes[0]), { id: 17, result: { accepted: true } })
  } finally {
    client.dispose()
  }
})

test('a permission request is answered only after the user response resolves', async () => {
  const { child, writes, client } = makeClient()
  const answer = deferred()
  let seen = false
  try {
    client.onRequest(async message => {
      seen = true
      assert.equal(message.id, 41)
      assert.equal(message.method, 'interaction/requestPermission')
      return answer.promise
    })
    child.stdout.write(`${JSON.stringify({
      id: 41,
      method: 'interaction/requestPermission',
      params: { requestId: 'perm-1', options: [{ optionId: 'allow', response: { decision: 'allow' } }] },
    })}\n`)
    await flush()
    await flush()
    assert.equal(seen, true)
    assert.equal(writes.length, 0)

    answer.resolve({ decision: 'allow', reason: 'Approved once' })
    await flush()
    await flush()
    assert.equal(writes.length, 1)
    assert.deepEqual(JSON.parse(writes[0]), {
      id: 41,
      result: { decision: 'allow', reason: 'Approved once' },
    })
  } finally {
    client.dispose()
  }
})

test('server request failures return a JSON-RPC error with the same id', async () => {
  const { child, writes, client } = makeClient()
  try {
    client.onRequest(() => {
      const error = new Error('unsupported')
      error.code = -32601
      throw error
    })
    child.stdout.write(`${JSON.stringify({ id: 9, method: 'unknown/method', params: {} })}\n`)
    await flush()
    await flush()
    assert.equal(writes.length, 1)
    assert.deepEqual(JSON.parse(writes[0]), {
      id: 9,
      error: { code: -32601, message: 'unsupported' },
    })
  } finally {
    client.dispose()
  }
})

test('outgoing requests time out and late responses are ignored', async () => {
  const { child, client } = makeClient({ requestTimeoutMs: 20 })
  try {
    await assert.rejects(client.request('session/create', { workspace: {} }), /timed out/i)
    child.stdout.write(`${JSON.stringify({ id: 1, result: { late: true } })}\n`)
    await flush()
    const second = client.request('runtime/capabilities', {})
    await flush()
    child.stdout.write(`${JSON.stringify({ id: 2, result: { ok: true } })}\n`)
    assert.deepEqual(await second, { ok: true })
  } finally {
    client.dispose()
  }
})

test('exiting the child rejects pending work and suppresses late server responses', async () => {
  const { child, writes, exits, client } = makeClient()
  const userAnswer = deferred()
  try {
    client.onRequest(() => userAnswer.promise)
    child.stdout.write(`${JSON.stringify({ id: 77, method: 'interaction/requestPermission', params: {} })}\n`)
    const pending = client.request('session/create', {})
    await flush()
    await flush()
    assert.equal(writes.length, 1)

    child.emit('exit', 1, null)
    await assert.rejects(pending, /exited/i)
    assert.equal(exits.length, 1)
    const writtenAfterExit = writes.length

    userAnswer.resolve({ decision: 'allow' })
    await flush()
    await flush()
    assert.equal(writes.length, writtenAfterExit)
  } finally {
    client.dispose()
  }
})

test('malformed stdout lines do not break later protocol messages', async () => {
  const { child, client } = makeClient()
  const notifications = []
  try {
    client.onNotification(message => notifications.push(message))
    child.stdout.write('not-json\n')
    child.stdout.write(`${JSON.stringify({ method: 'session/event', params: { type: 'turn.completed' } })}\n`)
    await flush()
    assert.equal(notifications.length, 1)
    assert.equal(notifications[0].params.type, 'turn.completed')
  } finally {
    client.dispose()
  }
})

test('a closed child stdin is reported without an unhandled stream error', async () => {
  const child = spawn(
    process.execPath,
    ['-e', 'process.stdin.destroy(); setTimeout(() => process.exit(0), 400)'],
    { stdio: ['pipe', 'pipe', 'pipe'] },
  )
  const client = createProtocolClient({
    spawnChild: () => child,
    logger: quietLogger,
    requestTimeoutMs: 1000,
  })
  try {
    await new Promise(resolve => setTimeout(resolve, 100))
    await assert.rejects(client.request('session/create', {}), /ZCode app server/)
  } finally {
    client.dispose()
    child.kill('SIGKILL')
  }
})
