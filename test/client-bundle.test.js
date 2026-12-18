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
  assert.deepEqual(module.inject, ['slots', 'locale', 'remote', 'layout'])
})

test('client apply registers dictionaries, ZCode navigation, and the phone-access settings section', () => {
  const module = loadBundle()
  const locales = []
  const sections = []
  const injected = []
  const effects = []
  const remote = { marker: 'remote-connection-service' }
  const panelInfo = {
    getSnapshot: () => ({ activePanelId: 'zcode' }),
    subscribe: () => () => {},
  }
  const slots = {
    inject(_name, factory) { return factory() },
    register(options, component) {
      sections.push({ options, component })
      return () => {}
    },
  }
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
    slots,
    layout: { panelInfo },
    inject(dependencies, callback) {
      injected.push(dependencies)
      callback({
        slots,
        remote: { remoteConnection: remote },
      })
    },
  }
  module.apply(ctx)
  assert.equal(locales.length, 1)
  assert.equal(locales[0].namespace, 'mobileCompanion')
  assert.equal(locales[0].dictionaries.zh['settings.nav'], '手机访问')
  assert.ok(locales[0].dictionaries.zh['zcode.official.title'])
  assert.ok(locales[0].dictionaries.en['zcode.official.title'])
  assert.ok(locales[0].dictionaries.zh['mobile.officialRemote'])
  assert.ok(locales[0].dictionaries.en['mobile.officialRemote'])
  assert.deepEqual(injected, [['remote.remoteConnection']])
  assert.equal(sections.length, 3)

  const settings = sections.find(section => section.options.name === 'settings.section')
  assert.equal(settings.options.id, 'mobile-companion')
  assert.equal(settings.options.order, 30)
  assert.equal(settings.options.label(), 'mobileCompanion:settings.nav')
  assert.equal(typeof settings.component, 'function')
  assert.equal(settings.options.inject().remote, remote)

  const main = sections.find(section => section.options.name === 'main')
  assert.equal(main.options.key, 'zcode')
  assert.equal(typeof main.component, 'function')
  const mainFace = main.options.inject()
  assert.equal(mainFace.panelInfo, panelInfo)
  assert.equal(mainFace.locale.bind('ns')('key'), 'ns:key')

  const sidebar = sections.find(section => section.options.name === 'sidebar.panellist')
  assert.equal(sidebar.options.id, 'zcode')
  assert.equal(sidebar.options.order, 1)
  assert.equal(sidebar.options.label(), 'mobileCompanion:zcode.nav')
  assert.equal(typeof sidebar.component, 'function')
  assert.equal(effects.length, 1)
})
