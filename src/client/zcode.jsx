import React from 'react'
import { getZcodeDesktopTask, getZcodeDesktopTasks } from './api.js'
import { useTranslator } from './locales.js'
import { styles } from './styles.js'

export const ZCODE_PANEL_ID = 'zcode'
const POLL_MS = 2000
const LIST_LIMIT = 20
const MESSAGE_LIMIT = 200
const WAITING_RE = /waiting|needs?[-_ ]?(?:input|approval|permission|user)|permission[-_ ]?required/i

let timeFormatter

function formatTime(value) {
  if (!Number.isFinite(value)) return ''
  try {
    timeFormatter ??= new Intl.DateTimeFormat(undefined, {
      month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
    })
    return timeFormatter.format(new Date(value))
  } catch {
    return ''
  }
}

function workspaceName(value) {
  if (typeof value !== 'string' || value.trim() === '') return ''
  const clean = value.replace(/[\\/]+$/, '')
  const parts = clean.split(/[\\/]/)
  return parts[parts.length - 1] || clean
}

function modelName(value) {
  if (typeof value !== 'string') return ''
  const slash = value.lastIndexOf('/')
  return slash >= 0 ? value.slice(slash + 1) : value
}

function waitingStatus(status) {
  return typeof status === 'string' && WAITING_RE.test(status)
}

function statusLabel(status, t) {
  if (status === 'running') return t('zcode.status.running')
  if (status === 'completed') return t('zcode.status.completed')
  if (status === 'error') return t('zcode.status.error')
  if (status === 'idle' || !status) return t('zcode.status.idle')
  if (waitingStatus(status)) return t('zcode.status.waiting')
  if (status === 'unknown') return t('zcode.status.unknown')
  return String(status)
}

function statusClass(status) {
  if (status === 'running') return 'dshmc-zstatus-running'
  if (status === 'completed') return 'dshmc-zstatus-completed'
  if (status === 'error') return 'dshmc-zstatus-error'
  if (status === 'idle' || !status) return 'dshmc-zstatus-idle'
  if (waitingStatus(status)) return 'dshmc-zstatus-waiting'
  return 'dshmc-zstatus-unknown'
}

function roleLabel(role, t) {
  if (role === 'user') return t('zcode.role.user')
  if (role === 'assistant') return t('zcode.role.assistant')
  return role || t('zcode.role.unknown')
}

function roleKind(role) {
  if (role === 'user') return 'user'
  if (role === 'assistant') return 'assistant'
  return 'unknown'
}

function usePageActive(panelInfo) {
  const [active, setActive] = React.useState(false)
  React.useEffect(() => {
    if (!panelInfo || typeof document === 'undefined') return undefined
    const update = () => {
      let snapshot
      try {
        snapshot = panelInfo.getSnapshot?.()
      } catch {
        snapshot = undefined
      }
      setActive(Boolean(document.visibilityState === 'visible' && snapshot?.activePanelId === ZCODE_PANEL_ID))
    }
    update()
    const unsubscribe = panelInfo.subscribe?.(update)
    document.addEventListener('visibilitychange', update)
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe()
      else if (typeof unsubscribe?.dispose === 'function') unsubscribe.dispose()
      document.removeEventListener('visibilitychange', update)
    }
  }, [panelInfo])
  return active
}

function usePolling(active, fetcher, intervalMs = POLL_MS) {
  const [state, setState] = React.useState({ phase: 'loading', data: null, error: false })
  const [reload, setReload] = React.useState(0)

  React.useEffect(() => {
    if (!active) return undefined
    let alive = true
    let timer = null
    let controller = null

    async function tick() {
      controller = new AbortController()
      try {
        const data = await fetcher(controller.signal)
        if (!alive) return
        setState({ phase: 'ready', data, error: false })
      } catch {
        if (!alive || controller.signal.aborted) return
        setState(current => ({
          ...current,
          phase: current.data ? 'ready' : 'error',
          error: true,
        }))
      }
      if (alive) timer = setTimeout(tick, intervalMs)
    }

    void tick()
    return () => {
      alive = false
      if (timer !== null) clearTimeout(timer)
      controller?.abort()
    }
  }, [active, fetcher, intervalMs, reload])

  const refresh = React.useCallback(() => setReload(value => value + 1), [])
  return { state, refresh }
}

function StateBlock({ text, error = false, action, onAction }) {
  return (
    <div className={`dshmc-zstate${error ? ' dshmc-error' : ''}`}>
      <p>{text}</p>
      {action ? (
        <button className="dshmc-button dshmc-button-outline" type="button" onClick={onAction}>
          {action}
        </button>
      ) : null}
    </div>
  )
}

function StatusBadge({ status, t, subtle = false }) {
  const normalized = typeof status === 'string' && status ? status : 'idle'
  return (
    <span className={`dshmc-zstatus ${statusClass(normalized)}${subtle ? ' dshmc-zstatus-subtle' : ''}`}>
      <span className="dshmc-zdot" aria-hidden="true" />
      <span>{statusLabel(normalized, t)}</span>
    </span>
  )
}

function DesktopList({ active, t, onOpen }) {
  const fetcher = React.useCallback(signal => getZcodeDesktopTasks(LIST_LIMIT, signal), [])
  const { state, refresh } = usePolling(active, fetcher)
  const data = state.data
  const unavailable = data?.available === false
  const tasks = Array.isArray(data?.tasks) ? data.tasks : []

  return (
    <div className="dshmc-zscroll">
      <div className="dshmc-ztoolbar">
        <span className="dshmc-zbadge">{t('zcode.readOnly')}</span>
        <button className="dshmc-button dshmc-button-ghost" type="button" onClick={refresh}>
          {t('zcode.refresh')}
        </button>
      </div>
      {state.phase === 'loading' ? <StateBlock text={t('zcode.loading')} /> : null}
      {state.phase === 'error' ? (
        <StateBlock
          text={t('zcode.loadFailed')}
          error
          action={t('zcode.retry')}
          onAction={refresh}
        />
      ) : null}
      {state.phase === 'ready' && state.error ? (
        <p className="dshmc-zbanner">{t('zcode.refreshFailed')}</p>
      ) : null}
      {state.phase === 'ready' && unavailable ? (
        <StateBlock text={t('zcode.unavailable')} />
      ) : null}
      {state.phase === 'ready' && !unavailable && tasks.length === 0 ? (
        <StateBlock text={t('zcode.empty')} />
      ) : null}
      {state.phase === 'ready' && !unavailable && tasks.length > 0 ? (
        <div className="dshmc-zlist">
          {tasks.map(task => (
            <button
              key={task.id}
              type="button"
              className="dshmc-zrow"
              onClick={() => onOpen(task.id)}
            >
              <div className="dshmc-zrow-top">
                <span className="dshmc-zrow-title">{task.title || t('zcode.untitled')}</span>
                <StatusBadge status={task.status} t={t} />
              </div>
              <div className="dshmc-zrow-bottom">
                <span className="dshmc-zrow-workspace">
                  {workspaceName(task.workspacePath) || t('zcode.noWorkspace')}
                </span>
                <span className="dshmc-zrow-time">{formatTime(task.updatedAt)}</span>
              </div>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function ToolBlock({ block, t }) {
  return (
    <div className="dshmc-ztool">
      <div className="dshmc-ztool-head">
        <span className="dshmc-ztool-name dshmc-code">{block.name || t('zcode.tool.fallback')}</span>
        <StatusBadge status={block.status} t={t} subtle />
      </div>
      {block.title ? <div className="dshmc-ztool-title">{block.title}</div> : null}
      {block.input != null ? (
        <details className="dshmc-ztool-detail">
          <summary>{t('zcode.tool.input')}</summary>
          <pre className="dshmc-ztool-pre">{block.input}</pre>
        </details>
      ) : null}
      {block.output != null ? (
        <details className="dshmc-ztool-detail">
          <summary>{t('zcode.tool.output')}</summary>
          <pre className="dshmc-ztool-pre">{block.output}</pre>
        </details>
      ) : null}
      {block.truncated ? <p className="dshmc-zhint">{t('zcode.truncatedBlock')}</p> : null}
    </div>
  )
}

function Block({ block, t }) {
  if (block.type === 'text') {
    return (
      <div className="dshmc-ztext">
        {block.text}
        {block.truncated ? <p className="dshmc-zhint">{t('zcode.truncatedBlock')}</p> : null}
      </div>
    )
  }
  if (block.type === 'reasoning') {
    return (
      <details className="dshmc-zreason">
        <summary>{t('zcode.reasoning')}</summary>
        <div className="dshmc-ztext">
          {block.text}
          {block.truncated ? <p className="dshmc-zhint">{t('zcode.truncatedBlock')}</p> : null}
        </div>
      </details>
    )
  }
  if (block.type === 'tool') return <ToolBlock block={block} t={t} />
  if (block.type === 'error') {
    return (
      <div className="dshmc-zerror">
        <div className="dshmc-zerror-name">{block.name}</div>
        <div className="dshmc-zerror-message">{block.message}</div>
        {block.truncated ? <p className="dshmc-zhint">{t('zcode.truncatedBlock')}</p> : null}
      </div>
    )
  }
  return null
}

function Message({ message, t }) {
  const kind = roleKind(message.role)
  const blocks = Array.isArray(message.blocks) ? message.blocks : []
  return (
    <article className="dshmc-zmessage">
      <header className="dshmc-zmsg-head">
        <span className={`dshmc-zrole dshmc-zrole-${kind}`}>{roleLabel(message.role, t)}</span>
        {Number.isFinite(message.ts) ? (
          <span className="dshmc-zmsg-time">{formatTime(message.ts)}</span>
        ) : null}
      </header>
      <div className="dshmc-zmsg-blocks">
        {blocks.map((block, index) => <Block key={index} block={block} t={t} />)}
      </div>
    </article>
  )
}

function DesktopDetail({ id, active, t, onBack }) {
  const fetcher = React.useCallback(
    signal => getZcodeDesktopTask(id, MESSAGE_LIMIT, signal),
    [id],
  )
  const { state, refresh } = usePolling(active, fetcher)
  const data = state.data
  const task = data?.available ? data.task : null
  const unavailable = data?.available === false
  const title = task?.title || t('zcode.detailFallback')
  const messages = Array.isArray(task?.messages) ? task.messages : []

  return (
    <>
      <header className="dshmc-zdetail-head">
        <div className="dshmc-zdetail-top">
          <button className="dshmc-zback" type="button" onClick={onBack} aria-label={t('zcode.back')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
            <span>{t('zcode.back')}</span>
          </button>
          <button className="dshmc-button dshmc-button-ghost" type="button" onClick={refresh}>
            {t('zcode.refresh')}
          </button>
        </div>
        <div className="dshmc-zdetail-title-row">
          <h1 className="dshmc-zdetail-title">{title}</h1>
          <span className="dshmc-zbadge">{t('zcode.readOnly')}</span>
        </div>
        {task ? (
          <>
            <div className="dshmc-zmeta">
              <StatusBadge status={task.status} t={t} />
              {Number.isFinite(task.updatedAt) ? (
                <span className="dshmc-zmeta-item">{formatTime(task.updatedAt)}</span>
              ) : null}
              {task.mode ? <span className="dshmc-zmeta-item">{task.mode}</span> : null}
              {task.model ? <span className="dshmc-zmeta-item">{modelName(task.model)}</span> : null}
            </div>
            {task.workspacePath ? (
              <div className="dshmc-zworkspace dshmc-code">{task.workspacePath}</div>
            ) : null}
          </>
        ) : null}
      </header>
      <div className="dshmc-zscroll">
        {state.phase === 'loading' ? <StateBlock text={t('zcode.loadingDetail')} /> : null}
        {state.phase === 'error' ? (
          <StateBlock
            text={t('zcode.detailFailed')}
            error
            action={t('zcode.retry')}
            onAction={refresh}
          />
        ) : null}
        {state.phase === 'ready' && state.error ? (
          <p className="dshmc-zbanner">{t('zcode.refreshFailed')}</p>
        ) : null}
        {state.phase === 'ready' && unavailable ? (
          <StateBlock text={t('zcode.unavailable')} />
        ) : null}
        {state.phase === 'ready' && task ? (
          <>
            {task.truncated ? <p className="dshmc-ztruncated">{t('zcode.truncated')}</p> : null}
            {messages.length === 0 ? (
              <StateBlock text={t('zcode.emptyDetail')} />
            ) : (
              <div className="dshmc-zmessages">
                {messages.map(message => <Message key={message.id} message={message} t={t} />)}
              </div>
            )}
          </>
        ) : null}
      </div>
    </>
  )
}

export function ZCodePage({ locale, panelInfo }) {
  const t = useTranslator(locale)
  const active = usePageActive(panelInfo)
  const [tab, setTab] = React.useState('desktop')
  const [selectedId, setSelectedId] = React.useState(null)

  return (
    <div className="dshmc-zpage">
      <style>{styles}</style>
      <div className="dshmc-zstack">
        {selectedId !== null ? (
          <DesktopDetail
            id={selectedId}
            active={active}
            t={t}
            onBack={() => setSelectedId(null)}
          />
        ) : (
          <>
            <header className="dshmc-zhead">
              <h1 className="dshmc-ztitle">{t('zcode.title')}</h1>
            </header>
            <div className="dshmc-ztabs" role="group" aria-label={t('zcode.title')}>
              <button
                type="button"
                className="dshmc-ztab"
                aria-pressed={tab === 'desktop'}
                onClick={() => setTab('desktop')}
              >
                {t('zcode.segment.desktop')}
              </button>
              <button
                type="button"
                className="dshmc-ztab"
                aria-pressed={tab === 'phone'}
                onClick={() => setTab('phone')}
              >
                {t('zcode.segment.phone')}
              </button>
            </div>
            {tab === 'desktop' ? (
              <DesktopList active={active} t={t} onOpen={setSelectedId} />
            ) : (
              <div className="dshmc-zscroll">
                <StateBlock text={t('zcode.phonePlaceholder')} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export function ZCodePanelIcon({ size = 16, active = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={active ? 1.9 : 1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8.5 7.5 4 12l4.5 4.5" />
      <path d="M15.5 7.5 20 12l-4.5 4.5" />
      <path d="M13.6 5.5 10.4 18.5" />
    </svg>
  )
}
