const FALLBACK_TITLE = 'Harness'
const ERROR_COOLDOWN_MS = 10_000

function deliveryConfigured(store) {
  try {
    const state = store.get()
    return state?.settings?.notifier !== false
      && Array.isArray(state?.subscriptions)
      && state.subscriptions.length > 0
  } catch {
    return false
  }
}

function sessionIdOf(agent) {
  return typeof agent?.id === 'string' && agent.id.length > 0 ? agent.id : null
}

/**
 * One notification path for DSH events, the ZCode desktop watcher, and phone
 * tasks. Reading the switch at send time makes toggling immediate.
 */
export function createNotifier({ store, push, logger = console }) {
  return async function notify(payload) {
    let state
    try {
      state = store.get()
    } catch {
      return { skipped: 'no-state' }
    }
    if (state?.settings?.notifier === false) return { skipped: 'disabled' }
    if (!Array.isArray(state?.subscriptions) || state.subscriptions.length === 0) {
      return { skipped: 'no-subscriptions' }
    }
    try {
      return await push.notifyAll(payload)
    } catch (error) {
      logger.warn?.(`[mobile-companion] notification delivery failed: ${error?.message ?? error}`)
      return { sent: 0, removed: 0, failed: 1 }
    }
  }
}

/**
 * Watch DSH approval, question, turn-completion, and error events.
 * Waterfall listeners return next() without waiting for network delivery.
 */
export function installNotifications({
  ctx,
  push,
  store,
  logger = console,
  resolveTitle = () => undefined,
}) {
  const notify = createNotifier({ store, push, logger })
  const lastTurnBySession = new Map()
  const lastErrorAt = new Map()

  async function titleFor(sessionId, session) {
    try {
      const value = await resolveTitle(sessionId, session)
      if (typeof value === 'string' && value.trim() !== '') return value.trim()
    } catch {
      // Fall back to a stable app name; never log title content.
    }
    return FALLBACK_TITLE
  }

  function schedule({ sessionId, session, status, body }) {
    const id = sessionId ?? null
    const at = Date.now()
    void (async () => {
      const title = await titleFor(id, session)
      const payload = {
        title,
        body,
        tag: `harness-${id ?? 'global'}`,
        data: { kind: 'harness', sessionId: id, status, at },
      }
      await notify(payload)
    })()
  }

  function errorSlot(id) {
    const key = id ?? 'global'
    const now = Date.now()
    const last = lastErrorAt.get(key)
    if (typeof last === 'number' && now - last < ERROR_COOLDOWN_MS) return false
    lastErrorAt.set(key, now)
    return true
  }

  function onApproval(req, next) {
    if (!req?.signal?.aborted && deliveryConfigured(store)) {
      schedule({
        sessionId: sessionIdOf(req?.agent),
        status: 'approval',
        body: '需要审批',
      })
    }
    return next()
  }

  function onQuestions(request, next) {
    if (!request?.signal?.aborted && deliveryConfigured(store)) {
      schedule({
        sessionId: sessionIdOf(request?.agent),
        status: 'question',
        body: '需要你回答',
      })
    }
    return next()
  }

  function onSessionEvent(session, event) {
    if (event?.type !== 'turn/end') return
    if (!deliveryConfigured(store)) return
    const id = sessionIdOf(session)
    const turn = event?.data?.turn
    if (id !== null && (typeof turn === 'number' || typeof turn === 'string')) {
      if (lastTurnBySession.get(id) === turn) return
      lastTurnBySession.set(id, turn)
    }
    const kind = event?.data?.reason?.kind
    if (kind === 'completed') {
      schedule({ sessionId: id, session, status: 'completed', body: '回合已完成' })
    } else if (kind === 'max-tokens') {
      schedule({ sessionId: id, session, status: 'max-tokens', body: '已达到输出上限' })
    } else if (kind === 'error') {
      if (!errorSlot(id)) return
      schedule({ sessionId: id, session, status: 'error', body: '回合出错' })
    }
  }

  function onAgentError(payload) {
    if (!deliveryConfigured(store)) return
    const id = sessionIdOf(payload?.agent)
    if (!errorSlot(id)) return
    schedule({ sessionId: id, status: 'error', body: '任务出错' })
  }

  const disposers = [
    ctx.on('approval/request', onApproval),
    ctx.on('user-questions/request', onQuestions),
    ctx.on('session/event', onSessionEvent),
    ctx.on('agent/error', onAgentError),
  ]

  return () => {
    for (const dispose of disposers) {
      try { dispose?.() } catch {}
    }
  }
}
