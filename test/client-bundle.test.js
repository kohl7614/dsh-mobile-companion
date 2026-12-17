import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

test('built client bundle registers a lazy factory with the expected exports', () => {
  const code = fs.readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8')
  let definition
  const fakeWindow = { __ModuleLoader__: { load(value) { definition = value } } }
  new Function('window', code)(fakeWindow)
  assert.equal(definition.id, 'dsh-mobile-companion')
  assert.equal(typeof definition.factory, 'function')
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
  const module = definition.factory(name => {
    if (name === 'react') return ReactStub
    throw new Error(`unexpected runtime import: ${name}`)
  })
  assert.equal(typeof module.apply, 'function')
  assert.deepEqual(module.inject, ['slots', 'locale', 'remote'])
})
