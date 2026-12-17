import test from 'node:test'
import assert from 'node:assert/strict'
import { EventEmitter } from 'node:events'
import { createPower } from '../src/host/power.js'

test('keep-awake starts, refreshes, stops, and restarts with the setting', () => {
  let enabled = true
  const calls = []
  const children = []
  const spawn = (command, args, options) => {
    const child = new EventEmitter()
    child.kill = signal => { child.killed = signal }
    calls.push({ command, args, options, child })
    children.push(child)
    return child
  }

  const power = createPower({
    enabled: () => enabled,
    spawn,
    pid: 4242,
    platform: 'darwin',
    logger: { warn: () => {} },
  })

  power.start()
  assert.equal(calls.length, 1)
  assert.equal(calls[0].command, 'caffeinate')
  assert.deepEqual(calls[0].args, ['-i', '-s', '-w', '4242'])
  assert.deepEqual(calls[0].options, { stdio: 'ignore' })

  power.refresh()
  assert.equal(calls.length, 1, 'refresh is idempotent while enabled')

  enabled = false
  power.refresh()
  assert.equal(children[0].killed, 'SIGTERM')

  enabled = true
  power.refresh()
  assert.equal(calls.length, 2, 'refresh starts a new process after re-enabling')

  power.stop()
  assert.equal(children[1].killed, 'SIGTERM')
  power.refresh()
  assert.equal(calls.length, 2, 'a stopped controller does not restart')
})
