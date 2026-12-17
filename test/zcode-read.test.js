import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { createZcodeReader, normalizeTranscript } from '../src/host/zcode-read.js'

const CREATE_TASKS = `
CREATE TABLE tasks (
  workspace_key TEXT,
  workspace_path TEXT,
  workspace_identity TEXT,
  task_id TEXT,
  title TEXT,
  task_status TEXT,
  provider TEXT,
  mode TEXT,
  model TEXT,
  migration_source TEXT,
  forked_from_task_id TEXT,
  created_at INTEGER,
  updated_at INTEGER,
  unread_at INTEGER,
  last_unread_at INTEGER,
  pinned INTEGER,
  archived INTEGER,
  deleted INTEGER,
  title_overridden INTEGER,
  meta_json TEXT,
  searchable_text TEXT,
  cron_automation_id TEXT,
  off_peak_task_id TEXT
)`

const CREATE_MESSAGE = `
CREATE TABLE message (
  id TEXT,
  session_id TEXT,
  time_created INTEGER,
  time_updated INTEGER,
  data TEXT,
  sequence INTEGER
)`

const CREATE_PART = `
CREATE TABLE part (
  id TEXT,
  message_id TEXT,
  session_id TEXT,
  time_created INTEGER,
  time_updated INTEGER,
  data TEXT,
  sequence INTEGER
)`

function createFixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'mobile-companion-zcode-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  fs.mkdirSync(path.join(root, 'v2'), { recursive: true })
  fs.mkdirSync(path.join(root, 'cli', 'db'), { recursive: true })
  const tasksPath = path.join(root, 'v2', 'tasks-index.sqlite')
  const messagesPath = path.join(root, 'cli', 'db', 'db.sqlite')

  const tasks = new DatabaseSync(tasksPath)
  tasks.exec(CREATE_TASKS)
  const insertTask = tasks.prepare(`
    INSERT INTO tasks
      (workspace_key, workspace_path, task_id, title, task_status, mode, model,
       created_at, updated_at, archived, deleted)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
  insertTask.run('w1', '/work/a', 'sess_a', 'Alpha', 'running', 'build', 'model-a', 1000, 3000, 0, 0)
  insertTask.run('w1', '/work/b', 'sess_b', 'Beta', 'completed', 'edit', 'model-b', 1000, 2000, 0, 0)
  insertTask.run('w1', '/work/c', 'sess_c', 'Archived', 'completed', 'build', 'model-c', 1000, 4000, 1, 0)
  insertTask.run('w1', '/work/d', 'sess_d', 'Deleted', 'completed', 'build', 'model-d', 1000, 5000, 0, 1)
  insertTask.run('w1', '', 'sess_e', null, null, null, null, 1000, 1000, 0, 0)
  tasks.close()

  const messages = new DatabaseSync(messagesPath)
  messages.exec(CREATE_MESSAGE)
  messages.exec(CREATE_PART)
  const insertMessage = messages.prepare(`
    INSERT INTO message (id, session_id, time_created, time_updated, data, sequence)
    VALUES (?, ?, ?, ?, ?, ?)
  `)
  const insertPart = messages.prepare(`
    INSERT INTO part (id, message_id, session_id, time_created, time_updated, data, sequence)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)
  const message = (id, sequence, time, data) => insertMessage.run(
    id, 'sess_a', time, time, JSON.stringify(data), sequence,
  )
  const part = (id, messageId, sequence, data) => insertPart.run(
    id, messageId, 'sess_a', 0, 0, typeof data === 'string' ? data : JSON.stringify(data), sequence,
  )

  message('m1', 0, 1000, { role: 'user' })
  message('m2', 1, 2000, { role: 'assistant' })
  message('m3', 2, 3000, {
    role: 'assistant',
    error: { name: 'ModelError', data: { message: 'Boom' } },
  })
  message('m4', 3, 4000, { role: 'user' })

  // Deliberately insert parts out of order; the reader must sort them.
  part('p5', 'm2', 3, {
    type: 'tool',
    callID: 'call_1',
    tool: 'bash',
    state: {
      status: 'completed',
      input: { command: 'echo hi' },
      output: 'hi\n',
      title: 'Run command',
    },
  })
  part('p2', 'm2', 0, { type: 'reasoning', text: 'Think' })
  part('p10', 'm2', 8, 'not-json')
  part('p3', 'm2', 1, { type: 'step-start' })
  part('p4', 'm2', 2, { type: 'text', text: 'World' })
  part('p1', 'm1', 0, { type: 'text', text: 'Hello' })
  part('p6', 'm2', 4, { type: 'step-finish', reason: 'stop' })
  part('p7', 'm2', 5, {
    type: 'tool',
    callID: 'call_2',
    tool: 'edit',
    state: {
      status: 'error',
      input: { path: 'a.txt' },
      error: 'Permission denied',
      title: 'Edit file',
    },
  })
  part('p8', 'm2', 6, { type: 'file', mime: 'text/plain', url: 'file:///tmp/a.txt' })
  part('p9', 'm2', 7, { type: 'timeline', timelineType: 'status' })
  part('p11', 'm3', 0, { type: 'text', text: 'Partial' })
  part('p12', 'm4', 0, { type: 'text', text: 'Latest' })
  messages.close()

  return { root, tasksPath, messagesPath }
}

function stateOf(file) {
  return { bytes: fs.readFileSync(file), mtimeMs: fs.statSync(file).mtimeMs }
}

test('listDesktopTasks orders recent, unarchived tasks and normalizes fields', (t) => {
  const { root } = createFixture(t)
  const reader = createZcodeReader({ root, logger: { warn: () => {} } })
  assert.equal(reader.available(), true)

  const two = reader.listDesktopTasks({ limit: 2 })
  assert.deepEqual(two, [{
    id: 'sess_a',
    title: 'Alpha',
    workspacePath: '/work/a',
    status: 'running',
    mode: 'build',
    model: 'model-a',
    updatedAt: 3000,
  }, {
    id: 'sess_b',
    title: 'Beta',
    workspacePath: '/work/b',
    status: 'completed',
    mode: 'edit',
    model: 'model-b',
    updatedAt: 2000,
  }])

  const all = reader.listDesktopTasks()
  assert.deepEqual(all.map(task => task.id), ['sess_a', 'sess_b', 'sess_e'])
  assert.deepEqual(all[2], {
    id: 'sess_e',
    title: '',
    workspacePath: '',
    status: 'idle',
    mode: '',
    model: '',
    updatedAt: 1000,
  })
})

test('getDesktopTask returns readable blocks, error details, and no raw fields', (t) => {
  const { root } = createFixture(t)
  const reader = createZcodeReader({ root, logger: { warn: () => {} } })
  const detail = reader.getDesktopTask({ id: 'sess_a' })
  assert.equal(detail.id, 'sess_a')
  assert.equal(detail.messageCount, 4)
  assert.equal(detail.truncated, false)
  assert.deepEqual(detail.messages.map(message => message.id), ['m1', 'm2', 'm3', 'm4'])
  assert.deepEqual(detail.messages[0], {
    id: 'm1',
    role: 'user',
    ts: 1000,
    blocks: [{ type: 'text', text: 'Hello' }],
  })

  const second = detail.messages[1]
  assert.equal(second.role, 'assistant')
  assert.equal(second.ts, 2000)
  assert.deepEqual(second.blocks.map(block => block.type), ['reasoning', 'text', 'tool', 'tool'])
  assert.deepEqual(second.blocks[0], { type: 'reasoning', text: 'Think' })
  assert.deepEqual(second.blocks[1], { type: 'text', text: 'World' })
  assert.equal(second.blocks[2].name, 'bash')
  assert.equal(second.blocks[2].callId, 'call_1')
  assert.equal(second.blocks[2].status, 'completed')
  assert.equal(second.blocks[2].title, 'Run command')
  assert.match(second.blocks[2].input, /echo hi/)
  assert.equal(second.blocks[2].output, 'hi\n')
  assert.equal(second.blocks[3].name, 'edit')
  assert.equal(second.blocks[3].status, 'error')
  assert.equal(second.blocks[3].output, 'Permission denied')

  assert.deepEqual(detail.messages[2].blocks.map(block => block.type), ['text', 'error'])
  assert.deepEqual(detail.messages[2].blocks[1], {
    type: 'error',
    name: 'ModelError',
    message: 'Boom',
  })
  assert.deepEqual(detail.messages[3].blocks, [{ type: 'text', text: 'Latest' }])
  assert.equal(JSON.stringify(detail).includes('"meta_json"'), false)
})

test('getDesktopTask serves the latest messages and reports truncation', (t) => {
  const { root } = createFixture(t)
  const reader = createZcodeReader({ root, logger: { warn: () => {} } })
  const detail = reader.getDesktopTask({ id: 'sess_a', limit: 2 })
  assert.equal(detail.messageCount, 4)
  assert.equal(detail.truncated, true)
  assert.deepEqual(detail.messages.map(message => message.id), ['m3', 'm4'])
  assert.equal(reader.getDesktopTask({ id: 'does-not-exist' }), null)
})

test('normalizeTranscript groups, sorts, and safely ignores unusable parts', () => {
  const messages = [
    { id: 'b', sequence: 2, time_created: 200, data: JSON.stringify({ role: 'assistant' }) },
    { id: 'a', sequence: 1, time_created: 100, data: { role: 'user' } },
    { id: 'empty', sequence: 3, time_created: 300, data: JSON.stringify({ role: 'assistant' }) },
    { id: 'bad', sequence: 4, time_created: 400, data: 'not-json' },
  ]
  const parts = [
    { id: 'p2', message_id: 'b', sequence: 2, data: JSON.stringify({ type: 'text', text: 'B' }) },
    { id: 'p1', message_id: 'a', sequence: 0, data: JSON.stringify({ type: 'text', text: 'A' }) },
    { id: 'p-step', message_id: 'empty', sequence: 0, data: JSON.stringify({ type: 'step-start' }) },
    { id: 'p-x', message_id: 'b', sequence: 3, data: 'not-json' },
    { id: 'p-r', message_id: 'b', sequence: 1, data: JSON.stringify({ type: 'reasoning', text: 'R' }) },
  ]
  const normalized = normalizeTranscript(messages, parts)
  assert.deepEqual(normalized.map(message => message.id), ['a', 'b'])
  assert.deepEqual(normalized[0], {
    id: 'a',
    role: 'user',
    ts: 100,
    blocks: [{ type: 'text', text: 'A' }],
  })
  assert.deepEqual(normalized[1].blocks.map(block => block.type), ['reasoning', 'text'])
})

test('normalizeTranscript reads state.error for failed tools that have no output', () => {
  const messages = [
    { id: 'm', sequence: 0, time_created: 100, data: JSON.stringify({ role: 'assistant' }) },
  ]
  const parts = [
    {
      id: 'p',
      message_id: 'm',
      sequence: 0,
      data: JSON.stringify({
        type: 'tool',
        callID: 'call_1',
        tool: 'bash',
        state: { status: 'error', input: { command: 'ls' }, error: 'EACCES: permission denied' },
      }),
    },
  ]
  const [message] = normalizeTranscript(messages, parts)
  const tool = message.blocks.find(block => block.type === 'tool')
  assert.equal(tool.status, 'error')
  assert.equal(tool.output, 'EACCES: permission denied')
})

test('available is false when ZCode data is absent and read paths do not write the databases', (t) => {
  const { root, tasksPath, messagesPath } = createFixture(t)
  const beforeTasks = stateOf(tasksPath)
  const beforeMessages = stateOf(messagesPath)
  const reader = createZcodeReader({ root, logger: { warn: () => {} } })

  reader.available()
  reader.listDesktopTasks()
  reader.getDesktopTask({ id: 'sess_a' })
  reader.getDesktopTask({ id: 'sess_a', limit: 2 })

  assert.deepEqual(stateOf(tasksPath), beforeTasks)
  assert.deepEqual(stateOf(messagesPath), beforeMessages)

  const missing = createZcodeReader({ root: path.join(root, 'missing') })
  assert.equal(missing.available(), false)
})
