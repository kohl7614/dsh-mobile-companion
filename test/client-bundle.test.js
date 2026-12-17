import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

const ReactStub = {
  createElement: () => null,
  Fragment: Symbol.for('fragment'),
  useSyncExternalStore: () => undefined,
  useMemo: fn => fn(),
  useEffect: () => undefined,
  useRef: value => ({ current: value }),
  useState: value => [value, () => undefined],
  useCallback: fn => fn,
}

function loadBundle() {
  const code = fs.readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8')
  let definition
  const fakeWindow = { __ModuleLoader__: { load(value) { definition = value } } }
  new Function('window', code)(fakeWindow)
  assert.equal(definition.id, 'dsh-mobile-companion')
  assert.equal(typeof definition.factory, 'function')
  return definition.factory(name => {
    if (name === 'react') return ReactStub
    throw new Error(`unexpected runtime import: ${name}`)
  })
}

test('built client bundle registers a lazy factory with the expected exports', () => {
  const module = loadBundle()
  assert.equal(typeof module.apply, 'function')
  assert.deepEqual(module.inject, ['slots', 'locale', 'remote'])
})

test('client apply registers dictionaries and the phone-access settings section', () => {
  const module = loadBundle()
  const locales = []
  const sections = []
  const injected = []
  const effects = []
  const remote = { marker: 'remote-connection-service' }
  const ctx = {
    effect(setup, label) {
      const dispose = setup()
      effects.push({ label, dispose })
      return dispose
    },
    locale: {
      register(namespace, dictionaries) {
        locales.push({ namespace, dictionaries })
        return () => {}
      },
      bind(namespace) { return key => `${namespace}:${key}` },
      subscribe() { return () => {} },
      getSnapshot() { return { revision: 0 } },
    },
    inject(dependencies, callback) {
      injected.push(dependencies)
      callback({
        slots: {
          inject(name, factory) {
            assert.equal(name, 'settings.section')
            return factory()
          },
          register(options, component) {
            sections.push({ options, component })
            return () => {}
          },
        },
        remote: { remoteConnection: remote },
      })
    },
  }
  module.apply(ctx)
  assert.equal(locales.length, 1)
  assert.equal(locales[0].namespace, 'mobileCompanion')
  assert.equal(locales[0].dictionaries.zh['settings.nav'], '手机访问')
  assert.deepEqual(injected, [['remote.remoteConnection']])
  assert.equal(sections.length, 1)
  assert.equal(sections[0].options.name, 'settings.section')
  assert.equal(sections[0].options.id, 'mobile-companion')
  assert.equal(sections[0].options.order, 30)
  assert.equal(sections[0].options.label(), 'mobileCompanion:settings.nav')
  assert.equal(typeof sections[0].component, 'function')
  assert.equal(sections[0].options.inject().remote, remote)
  assert.equal(effects.length, 1)
})
