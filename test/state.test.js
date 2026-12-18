import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createStore } from '../src/host/state.js'

test('state store defaults, persists, and keeps file mode 0600', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mobile-companion-state-'))
  try {
    const store = createStore({ dir })
    assert.deepEqual(store.get().settings, { keepAwake: true, notifier: true, zcodeOfficialRemoteUrl: '' })
    assert.deepEqual(store.get().subscriptions, [])
    assert.equal(fs.statSync(store.path).mode & 0o777, 0o600)

    store.update(state => {
      state.settings.notifier = false
      state.settings.keepAwake = false
      state.subscriptions.push({
        endpoint: 'https://push.example.invalid/x',
        keys: { p256dh: 'key', auth: 'auth' },
      })
    })
    const reopened = createStore({ dir })
    assert.equal(reopened.get().settings.notifier, false)
    assert.equal(reopened.get().settings.keepAwake, false)
    assert.equal(reopened.get().subscriptions.length, 1)
    assert.equal(reopened.get().subscriptions[0].endpoint, 'https://push.example.invalid/x')

    const copy = reopened.get()
    copy.settings.notifier = true
    assert.equal(reopened.get().settings.notifier, false, 'get() must return a defensive copy')
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
})

test('state store recovers from a corrupt file', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mobile-companion-state-'))
  try {
    fs.writeFileSync(path.join(dir, 'state.json'), '{ not json')
    const warnings = []
    const store = createStore({ dir, logger: { warn: message => warnings.push(message) } })
    assert.deepEqual(store.get().settings, { keepAwake: true, notifier: true, zcodeOfficialRemoteUrl: '' })
    assert.equal(warnings.length, 1)
    assert.ok(fs.readdirSync(dir).some(name => name.startsWith('state.json.corrupt-')))
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
})

test('state store trims and persists the ZCode official remote URL', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mobile-companion-state-'))
  try {
    const store = createStore({ dir })
    store.update(state => {
      state.settings.zcodeOfficialRemoteUrl = '  https://zcode.example/remote?token=abc  '
    })
    const reopened = createStore({ dir })
    assert.equal(reopened.get().settings.zcodeOfficialRemoteUrl, 'https://zcode.example/remote?token=abc')
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
})
