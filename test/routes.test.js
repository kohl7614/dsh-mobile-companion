import test from 'node:test'
import assert from 'node:assert/strict'
import { PassThrough } from 'node:stream'
import { registerRoutes } from '../src/host/routes.js'

const quietLogger = { debug() {}, info() {}, warn() {}, error() {} }

function makeRoutes(api) {
  const routes = []
  const ctx = {
    webServer: {
      register(entry) {
        routes.push(entry)
        return () => {}
      },
    },
  }
  registerRoutes(ctx, api, { serviceWorkerSource: 'self.addEventListener("push", () => {})', logger: quietLogger })
  return routes.find(route => route.path === '/mobile/api')
}

async function dispatch(route, body) {
  const req = new PassThrough()
  req.method = 'POST'
  req.url = '/mobile/api/zcode/tasks'
  const response = {
    status: 0,
    body: '',
    writableEnded: false,
    writeHead(status) { response.status = status },
    end(value) {
      if (value !== undefined) response.body += String(value)
      response.writableEnded = true
    },
  }
  const pending = route.handler(req, response, { principal: { kind: 'owner' } })
  req.end(body)
  await pending
  return response
}

test('oversized API bodies get a clear 413 instead of a generic 500', async () => {
  let calls = 0
  const route = makeRoutes({
    handle: async () => {
      calls += 1
      return { status: 200, body: {} }
    },
  })
  const response = await dispatch(route, Buffer.alloc(600 * 1024, 0x61))
  assert.equal(response.status, 413)
  assert.equal(calls, 0)
  assert.deepEqual(JSON.parse(response.body), { error: 'request body too large' })
})

test('a 100k-character task prompt reaches the API within the larger body cap', async () => {
  const seen = []
  const route = makeRoutes({
    handle: async request => {
      seen.push(request)
      return { status: 200, body: { ok: true } }
    },
  })
  const prompt = '中'.repeat(100_000)
  const response = await dispatch(route, JSON.stringify({ content: prompt }))
  assert.equal(response.status, 200)
  assert.equal(seen.length, 1)
  assert.equal(seen[0].body.content.length, 100_000)
})
