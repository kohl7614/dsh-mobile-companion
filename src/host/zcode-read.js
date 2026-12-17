import fs from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'

const TEXT_LIMIT = 20_000
const TOOL_LIMIT = 4_000
const ERROR_LIMIT = 4_000
const SUMMARY_COLUMNS = 'task_id, title, workspace_path, task_status, mode, model, updated_at'
const LIVE_TASK_FILTER = 'COALESCE(deleted, 0) = 0 AND COALESCE(archived, 0) = 0'

function clampLimit(value, fallback, maximum) {
  const number = Number(value)
  if (!Number.isInteger(number) || number <= 0) return fallback
  return Math.min(number, maximum)
}

function parseMaybeJson(value) {
  if (typeof value !== 'string') return value
  try {
    return JSON.parse(value)
  } catch {
    return undefined
  }
}

function toDisplayText(value, limit) {
  if (value === undefined || value === null) return { text: null, truncated: false }
  let text
  if (typeof value === 'string') {
    text = value
  } else {
    try {
      text = JSON.stringify(value, null, 2)
    } catch {
      text = String(value)
    }
  }
  if (typeof text !== 'string') text = String(value)
  if (text.length > limit) {
    return { text: `${text.slice(0, limit)}\n…`, truncated: true }
  }
  return { text, truncated: false }
}

function timestampOf(row, data) {
  if (Number.isFinite(row.time_created)) return row.time_created
  if (Number.isFinite(row.ts)) return row.ts
  const time = data?.time
  if (Number.isFinite(time?.created)) return time.created
  if (Number.isFinite(time?.start)) return time.start
  return null
}

function errorMessage(value) {
  if (typeof value === 'string') return value
  if (!value || typeof value !== 'object') return ''
  if (typeof value.message === 'string') return value.message
  if (typeof value.data === 'string') return value.data
  if (value.data && typeof value.data === 'object') {
    if (typeof value.data.message === 'string') return value.data.message
    if (typeof value.data.error?.message === 'string') return value.data.error.message
    try { return JSON.stringify(value.data, null, 2) } catch { return '' }
  }
  try { return JSON.stringify(value, null, 2) } catch { return '' }
}

function errorBlock(error) {
  if (!error) return null
  const name = error && typeof error === 'object' && typeof error.name === 'string' && error.name
    ? error.name
    : 'Error'
  const clipped = toDisplayText(errorMessage(error), ERROR_LIMIT)
  const block = { type: 'error', name, message: clipped.text ?? '' }
  if (clipped.truncated) block.truncated = true
  return block
}

function toolBlock(data) {
  const state = data.state && typeof data.state === 'object' ? data.state : {}
  const name = typeof data.tool === 'string' && data.tool
    ? data.tool
    : (typeof data.name === 'string' && data.name ? data.name : 'tool')
  const callId = typeof data.callID === 'string'
    ? data.callID
    : (typeof data.callId === 'string' ? data.callId : null)
  const status = typeof state.status === 'string'
    ? state.status
    : (typeof data.status === 'string' ? data.status : 'unknown')
  const title = typeof state.title === 'string' && state.title ? state.title : null
  const input = toDisplayText(state.input, TOOL_LIMIT)
  const outputSource = state.output !== undefined
    ? state.output
    : (state.status === 'error' ? state.error : undefined)
  const output = toDisplayText(outputSource, TOOL_LIMIT)
  const block = { type: 'tool', name, callId, status, title, input: input.text, output: output.text }
  if (input.truncated || output.truncated) block.truncated = true
  return block
}

function partBlock(row) {
  if (!row || typeof row !== 'object') return null
  const data = parseMaybeJson(row.data)
  if (!data || typeof data !== 'object') return null
  if (data.type === 'text') {
    if (typeof data.text !== 'string' || data.text.length === 0) return null
    const clipped = toDisplayText(data.text, TEXT_LIMIT)
    const block = { type: 'text', text: clipped.text }
    if (clipped.truncated) block.truncated = true
    return block
  }
  if (data.type === 'reasoning') {
    if (typeof data.text !== 'string' || data.text.length === 0) return null
    const clipped = toDisplayText(data.text, TEXT_LIMIT)
    const block = { type: 'reasoning', text: clipped.text }
    if (clipped.truncated) block.truncated = true
    return block
  }
  if (data.type === 'tool') return toolBlock(data)
  return null
}

/**
 * Project ZCode message rows and their parts into a small, renderable
 * transcript. Unknown or malformed parts are ignored; ZCode data never gets
 * written back to the database.
 */
export function normalizeTranscript(messages, parts) {
  const messageList = Array.isArray(messages) ? messages : []
  const partList = Array.isArray(parts) ? parts : []
  const partsByMessage = new Map()

  partList.forEach((row, index) => {
    if (!row || typeof row !== 'object') return
    const messageId = row.message_id ?? row.messageId
    if (typeof messageId !== 'string' || messageId.length === 0) return
    const sequence = Number.isFinite(row.sequence) ? row.sequence : index
    let entries = partsByMessage.get(messageId)
    if (!entries) {
      entries = []
      partsByMessage.set(messageId, entries)
    }
    entries.push({ row, sequence, index })
  })
  for (const entries of partsByMessage.values()) {
    entries.sort((left, right) => left.sequence - right.sequence || left.index - right.index)
  }

  const orderedMessages = messageList
    .map((row, index) => ({ row, index, sequence: Number.isFinite(row?.sequence) ? row.sequence : index }))
    .sort((left, right) => left.sequence - right.sequence || left.index - right.index)

  const normalized = []
  for (const entry of orderedMessages) {
    const row = entry.row
    if (!row || typeof row !== 'object' || typeof row.id !== 'string' || row.id.length === 0) continue
    const data = parseMaybeJson(row.data)
    if (!data || typeof data !== 'object') continue

    const blocks = []
    for (const part of partsByMessage.get(row.id) ?? []) {
      const block = partBlock(part.row)
      if (block) blocks.push(block)
    }
    if (blocks.length === 0 && typeof data.text === 'string' && data.text.length > 0) {
      const clipped = toDisplayText(data.text, TEXT_LIMIT)
      const block = { type: 'text', text: clipped.text }
      if (clipped.truncated) block.truncated = true
      blocks.push(block)
    }
    const error = errorBlock(data.error)
    if (error) blocks.push(error)
    if (blocks.length === 0) continue

    normalized.push({
      id: row.id,
      role: typeof data.role === 'string' && data.role
        ? data.role
        : (typeof row.role === 'string' && row.role ? row.role : 'unknown'),
      ts: timestampOf(row, data),
      blocks,
    })
  }
  return normalized
}

function normalizeSummary(row) {
  return {
    id: row.task_id,
    title: typeof row.title === 'string' ? row.title : '',
    workspacePath: typeof row.workspace_path === 'string' ? row.workspace_path : '',
    status: typeof row.task_status === 'string' && row.task_status ? row.task_status : 'idle',
    mode: typeof row.mode === 'string' ? row.mode : '',
    model: typeof row.model === 'string' ? row.model : '',
    updatedAt: Number.isFinite(row.updated_at) ? row.updated_at : null,
  }
}

function openReadOnly(file) {
  const db = new DatabaseSync(file, { readOnly: true })
  try {
    db.exec('PRAGMA busy_timeout = 2000')
    db.exec('PRAGMA query_only = ON')
    return db
  } catch (error) {
    db.close()
    throw error
  }
}

function withDatabase(file, read) {
  const db = openReadOnly(file)
  try {
    return read(db)
  } finally {
    db.close()
  }
}

export function createZcodeReader({ root, logger = console } = {}) {
  if (typeof root !== 'string' || root.length === 0) throw new TypeError('ZCode root is required')
  void logger
  const rootDir = path.resolve(root)
  const tasksPath = path.join(rootDir, 'v2', 'tasks-index.sqlite')
  const messagesPath = path.join(rootDir, 'cli', 'db', 'db.sqlite')

  function available() {
    try {
      return fs.statSync(tasksPath).isFile() && fs.statSync(messagesPath).isFile()
    } catch {
      return false
    }
  }

  function listDesktopTasks({ limit = 20 } = {}) {
    if (!fs.existsSync(tasksPath)) return []
    const bounded = clampLimit(limit, 20, 100)
    return withDatabase(tasksPath, (db) => db.prepare(`
      SELECT ${SUMMARY_COLUMNS}
      FROM tasks
      WHERE ${LIVE_TASK_FILTER}
      ORDER BY COALESCE(updated_at, 0) DESC, task_id ASC
      LIMIT ?
    `).all(bounded).map(normalizeSummary))
  }

  function getDesktopTask({ id, limit = 200 } = {}) {
    if (typeof id !== 'string' || id.length === 0) return null
    if (!fs.existsSync(tasksPath) || !fs.existsSync(messagesPath)) return null
    const taskRow = withDatabase(tasksPath, (db) => db.prepare(`
      SELECT ${SUMMARY_COLUMNS}
      FROM tasks
      WHERE task_id = ? AND ${LIVE_TASK_FILTER}
      LIMIT 1
    `).get(id))
    if (!taskRow) return null

    const bounded = clampLimit(limit, 200, 500)
    return withDatabase(messagesPath, (db) => {
      const total = Number(db.prepare('SELECT COUNT(*) AS n FROM message WHERE session_id = ?').get(id)?.n ?? 0)
      const messageRows = db.prepare(`
        SELECT id, sequence, data, time_created
        FROM (
          SELECT id, sequence, data, time_created
          FROM message
          WHERE session_id = ?
          ORDER BY sequence DESC, id DESC
          LIMIT ?
        )
        ORDER BY sequence ASC, id ASC
      `).all(id, bounded)
      const messageIds = messageRows
        .map(row => row.id)
        .filter(value => typeof value === 'string' && value.length > 0)
      let partRows = []
      if (messageIds.length > 0) {
        const placeholders = messageIds.map(() => '?').join(', ')
        partRows = db.prepare(`
          SELECT id, message_id, sequence, data
          FROM part
          WHERE message_id IN (${placeholders})
        `).all(...messageIds)
      }
      return {
        ...normalizeSummary(taskRow),
        messages: normalizeTranscript(messageRows, partRows),
        messageCount: total,
        truncated: total > messageRows.length,
      }
    })
  }

  return { available, listDesktopTasks, getDesktopTask }
}
