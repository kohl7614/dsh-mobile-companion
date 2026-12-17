const TERMINAL = new Set(['completed', 'error'])
const WAITING = /waiting|needs?[-_ ]?(?:input|approval|permission|user)|permission[-_ ]?required/i

function normalizeStatus(status) {
  return typeof status === 'string' && status.length > 0 ? status : 'idle'
}

function isWaiting(status) {
  return typeof status === 'string' && WAITING.test(status)
}

function bodyFor(status) {
  if (status === 'completed') return 'ZCode 任务已完成'
  if (status === 'error') return 'ZCode 任务出错'
  if (isWaiting(status)) return 'ZCode 任务等待处理，请在 ZCode Desktop 或官方远程控制中处理'
  return 'ZCode 任务等待处理'
}

function notificationFor(task, status) {
  const title = typeof task.title === 'string' && task.title.trim() !== '' ? task.title.trim() : 'ZCode'
  return {
    title,
    body: bodyFor(status),
    tag: `zcode-${task.id}`,
    data: { kind: 'zcode', taskId: task.id, status, at: Date.now() },
  }
}

/**
 * Watch the ZCode desktop task index for observed status transitions. The
 * first snapshot is only a baseline. The watcher never writes ZCode data and
 * never blocks its polling loop on notification delivery.
 */
export function createDesktopTaskWatcher({
  reader,
  notify,
  intervalMs = 10_000,
  logger = console,
  autoStart = true,
} = {}) {
  if (!reader || typeof reader.listDesktopTasks !== 'function') {
    throw new TypeError('ZCode task watcher needs a reader')
  }
  if (typeof notify !== 'function') throw new TypeError('ZCode task watcher needs notify')
  const interval = Number.isFinite(intervalMs) && intervalMs > 0 ? intervalMs : 10_000
  const previous = new Map()
  let timer = null
  let polling = false
  let readFailing = false

  function dispatch(task, status) {
    try {
      const result = notify(notificationFor(task, status))
      if (result && typeof result.catch === 'function') {
        result.catch(error => {
          logger.warn?.(`[mobile-companion] ZCode task notification failed: ${error?.message ?? error}`)
        })
      }
    } catch (error) {
      logger.warn?.(`[mobile-companion] ZCode task notification failed: ${error?.message ?? error}`)
    }
  }

  async function pollOnce() {
    if (polling) return
    polling = true
    try {
      if (typeof reader.available === 'function') {
        let available
        try {
          available = reader.available()
        } catch (error) {
          if (!readFailing) logger.warn?.(`[mobile-companion] ZCode task watcher availability failed: ${error?.message ?? error}`)
          readFailing = true
          return
        }
        if (!available) return
      }

      let tasks
      try {
        tasks = await reader.listDesktopTasks({ limit: 100 })
      } catch (error) {
        if (!readFailing) logger.warn?.(`[mobile-companion] ZCode task watcher read failed: ${error?.message ?? error}`)
        readFailing = true
        return
      }
      if (readFailing) {
        logger.info?.('[mobile-companion] ZCode task watcher recovered')
        readFailing = false
      }

      const next = new Map()
      for (const task of Array.isArray(tasks) ? tasks : []) {
        if (!task || typeof task.id !== 'string' || task.id.length === 0) continue
        const status = normalizeStatus(task.status)
        next.set(task.id, status)
        const before = previous.get(task.id)
        if (before === undefined) continue
        if ((TERMINAL.has(status) && !TERMINAL.has(before)) || (isWaiting(status) && !isWaiting(before))) {
          dispatch(task, status)
        }
      }
      previous.clear()
      for (const [id, status] of next) previous.set(id, status)
    } finally {
      polling = false
    }
  }

  function start() {
    if (timer !== null) return
    void pollOnce()
    timer = setInterval(() => { void pollOnce() }, interval)
    timer.unref?.()
  }

  function stop() {
    if (timer === null) return
    clearInterval(timer)
    timer = null
  }

  if (autoStart) start()
  return { start, stop, pollOnce }
}
