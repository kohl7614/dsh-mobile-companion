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
