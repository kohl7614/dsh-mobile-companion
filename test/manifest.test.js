import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

test('manifest and built artifacts', () => {
  const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url)))
  assert.equal(pkg.name, 'dsh-mobile-companion')
  assert.equal(pkg.dsh.client.platform, 'web')
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-remote-connection'))
  assert.ok(fs.existsSync(new URL('../lib/index.js', import.meta.url)))
  const client = fs.readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8')
  assert.match(client, /dsh-mobile-companion/)
  assert.match(client, /settings\.section/)
  assert.match(client, /sidebar\.panellist/)
})

test('built host bundle imports and exports inject/apply', async () => {
  const host = await import('../lib/index.js')
  assert.deepEqual(host.inject, ['webServer'])
  assert.equal(typeof host.apply, 'function')
})
