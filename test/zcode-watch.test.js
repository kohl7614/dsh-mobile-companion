import test from 'node:test'
import assert from 'node:assert/strict'
import { createDesktopTaskWatcher } from '../src/host/zcode-watch.js'

const logger = { warn: () => {}, info: () => {} }

test('watcher notifies on observed transitions and dedupes unchanged statuses', async (t) => {
  let tasks = [
    { id: 'a', title: 'Alpha', status: 'running' },
    { id: 'b', title: '', status: 'running' },
  ]
  const calls = []
  const reader = {
    available: () => true,
    async listDesktopTasks() { return tasks },
  }
  const watcher = createDesktopTaskWatcher({
    reader,
    notify: payload => { calls.push(payload) },
    logger,
    autoStart: false,
  })
  t.after(() => watcher.stop())

  await watcher.pollOnce()
  assert.equal(calls.length, 0, 'first snapshot is the baseline')

  tasks = [{ ...tasks[0], status: 'completed' }, tasks[1]]
  await watcher.pollOnce()
  assert.equal(calls.length, 1)
  assert.equal(calls[0].title, 'Alpha')
  assert.equal(calls[0].body, 'ZCode 任务已完成')
  assert.equal(calls[0].tag, 'zcode-a')
  assert.equal(calls[0].data.kind, 'zcode')
  assert.equal(calls[0].data.taskId, 'a')
  assert.equal(calls[0].data.status, 'completed')
  assert.equal(typeof calls[0].data.at, 'number')
  assert.ok(calls[0].data.at > 0)
  assert.equal(JSON.stringify(calls[0]).includes('message'), false)

  await watcher.pollOnce()
  assert.equal(calls.length, 1, 'unchanged status is not re-notified')

  tasks = [tasks[0], { ...tasks[1], status: 'error' }]
  await watcher.pollOnce()
  assert.equal(calls.length, 2)
  assert.equal(calls[1].title, 'ZCode')
  assert.equal(calls[1].body, 'ZCode 任务出错')
  assert.equal(calls[1].tag, 'zcode-b')
})

test('watcher handles waiting states and later completion', async (t) => {
  let tasks = [{ id: 'w', title: 'Waiting task', status: 'running' }]
  const calls = []
  const watcher = createDesktopTaskWatcher({
    reader: { available: () => true, listDesktopTasks: () => tasks },
    notify: payload => { calls.push(payload) },
    logger,
    autoStart: false,
  })
  t.after(() => watcher.stop())

  await watcher.pollOnce()
  tasks = [{ ...tasks[0], status: 'waiting' }]
  await watcher.pollOnce()
  assert.equal(calls.length, 1)
  assert.match(calls[0].body, /等待处理.*ZCode Desktop.*官方远程控制/)

  await watcher.pollOnce()
  assert.equal(calls.length, 1)

  tasks = [{ ...tasks[0], status: 'waiting' }]
  await watcher.pollOnce()
  assert.equal(calls.length, 1)

  tasks = [{ ...tasks[0], status: 'completed' }]
  await watcher.pollOnce()
  assert.equal(calls.length, 2)
  assert.equal(calls[1].data.status, 'completed')
})

test('watcher skips reads while the reader is unavailable and clears its timer on stop', async (t) => {
  let available = false
  let reads = 0
  const watcher = createDesktopTaskWatcher({
    reader: {
      available: () => available,
      async listDesktopTasks() { reads += 1; return [] },
    },
    notify: () => {},
    logger,
    autoStart: false,
  })
  t.after(() => watcher.stop())
  await watcher.pollOnce()
  assert.equal(reads, 0)
  available = true
  await watcher.pollOnce()
  assert.equal(reads, 1)

  let polls = 0
  const ticking = createDesktopTaskWatcher({
    reader: {
      available: () => true,
      async listDesktopTasks() { polls += 1; return [] },
    },
    notify: () => {},
    intervalMs: 20,
    logger,
  })
  t.after(() => ticking.stop())
  await new Promise(resolve => setTimeout(resolve, 80))
  assert.ok(polls >= 2)
  ticking.stop()
  const seen = polls
  await new Promise(resolve => setTimeout(resolve, 60))
  assert.equal(polls, seen)
})
