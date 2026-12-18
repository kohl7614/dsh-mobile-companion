import React from 'react'
import {
  answerZcodePhonePermission,
  answerZcodePhoneUserInput,
  createZcodePhoneTask,
  getZcodeDesktopTask,
  getZcodeDesktopTasks,
  getSettings,
  getZcodePhoneTask,
  getZcodePhoneTasks,
  getZcodePhoneWorkspaces,
  normalizeZcodeOfficialRemoteUrl,
  sendZcodePhoneInput,
  stopZcodePhoneTask,
} from './api.js'
import { useTranslator } from './locales.js'
import { QrCode } from './qr.jsx'
import { styles } from './styles.js'

export const ZCODE_PANEL_ID = 'zcode'
const POLL_MS = 2000
const LIST_LIMIT = 20
const MESSAGE_LIMIT = 200
const WAITING_RE = /waiting|needs?[-_ ]?(?:input|approval|permission|user)|permission[-_ ]?required/i
const MODES = ['build', 'edit', 'plan', 'guarded', 'yolo']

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

function modeLabel(mode, t) {
  if (typeof mode !== 'string' || !mode) return ''
  return MODES.includes(mode) ? t(`zcode.mode.${mode}`) : mode
}

function waitingStatus(status) {
  return typeof status === 'string' && WAITING_RE.test(status)
}

function statusLabel(status, t) {
  if (status === 'running') return t('zcode.status.running')
  if (status === 'completed') return t('zcode.status.completed')
  if (status === 'error') return t('zcode.status.error')
  if (status === 'cancelled') return t('zcode.status.cancelled')
  if (status === 'pending') return t('zcode.status.pending')
  if (status === 'idle' || !status) return t('zcode.status.idle')
  if (waitingStatus(status)) return t('zcode.status.waiting')
  if (status === 'success' || status === 'done') return t('zcode.status.completed')
  if (status === 'failed' || status === 'failure') return t('zcode.status.error')
  if (status === 'active' || status === 'in_progress') return t('zcode.status.running')
  return t('zcode.status.unknown')
}

function statusClass(status) {
  if (status === 'running') return 'dshmc-zstatus-running'
  if (status === 'completed') return 'dshmc-zstatus-completed'
  if (status === 'error') return 'dshmc-zstatus-error'
  if (status === 'cancelled') return 'dshmc-zstatus-cancelled'
  if (status === 'pending') return 'dshmc-zstatus-waiting'
  if (status === 'idle' || !status) return 'dshmc-zstatus-idle'
  if (waitingStatus(status)) return 'dshmc-zstatus-waiting'
  if (status === 'success' || status === 'done') return 'dshmc-zstatus-completed'
  if (status === 'failed' || status === 'failure') return 'dshmc-zstatus-error'
  if (status === 'active' || status === 'in_progress') return 'dshmc-zstatus-running'
  return 'dshmc-zstatus-unknown'
}

function riskLabel(value, t) {
  if (value === 'low') return t('zcode.risk.low')
  if (value === 'medium') return t('zcode.risk.medium')
  if (value === 'high') return t('zcode.risk.high')
  return value || ''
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

function useResource(active, fetcher) {
  const [state, setState] = React.useState({ phase: 'loading', data: null, error: false })
  const [reload, setReload] = React.useState(0)

  React.useEffect(() => {
    if (!active) return undefined
    let alive = true
    const controller = new AbortController()
    setState(current => ({ ...current, phase: current.data ? 'ready' : 'loading', error: false }))
    Promise.resolve()
      .then(() => fetcher(controller.signal))
      .then(data => {
        if (alive) setState({ phase: 'ready', data, error: false })
      })
      .catch(() => {
        if (alive && !controller.signal.aborted) {
          setState(current => ({
            ...current,
            phase: current.data ? 'ready' : 'error',
            error: true,
          }))
        }
      })
    return () => {
      alive = false
      controller.abort()
    }
  }, [active, fetcher, reload])

  const refresh = React.useCallback(() => setReload(value => value + 1), [])
  return { state, refresh }
}

function messagesSignature(messages) {
  if (!Array.isArray(messages) || messages.length === 0) return '0'
  const last = messages[messages.length - 1]
  const blocks = Array.isArray(last?.blocks) ? last.blocks : []
  let size = 0
  for (const block of blocks) {
    if (typeof block.text === 'string') size += block.text.length
    if (typeof block.output === 'string') size += block.output.length
    if (typeof block.message === 'string') size += block.message.length
    if (typeof block.input === 'string') size += block.input.length
  }
  return `${messages.length}:${last?.id || ''}:${blocks.length}:${size}`
}

function useFollowLatest(active, signature, pendingKey) {
  const scrollerRef = React.useRef(null)
  const pinned = React.useRef(true)
  const lastSignature = React.useRef(null)
  const lastPending = React.useRef(null)
  const [showJump, setShowJump] = React.useState(false)

  const jumpToLatest = React.useCallback(() => {
    const element = scrollerRef.current
    if (!element) return
    element.scrollTop = element.scrollHeight
    pinned.current = true
    setShowJump(false)
  }, [])

  const onScroll = React.useCallback(() => {
    const element = scrollerRef.current
    if (!element) return
    const atBottom = element.scrollHeight - element.scrollTop - element.clientHeight <= 80
    pinned.current = atBottom
    if (atBottom) setShowJump(false)
  }, [])

  React.useEffect(() => {
    if (!active) return
    const element = scrollerRef.current
    if (!element) return
    if (pendingKey !== lastPending.current) {
      lastPending.current = pendingKey
      if (pendingKey) {
        element.scrollTop = 0
        pinned.current = false
        setShowJump(false)
        lastSignature.current = signature
        return
      }
      pinned.current = true
    }
    if (signature !== lastSignature.current) {
      if (lastSignature.current === null || pinned.current) {
        element.scrollTop = element.scrollHeight
        setShowJump(false)
      } else {
        setShowJump(true)
      }
      lastSignature.current = signature
    }
  }, [active, signature, pendingKey])

  return { scrollerRef, onScroll, showJump, jumpToLatest }
}

function StateBlock({ text, error = false, action, onAction }) {
  return (
    <div
      className={`dshmc-zstate${error ? ' dshmc-error' : ''}`}
      role={error ? 'alert' : 'status'}
    >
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
      <p className="dshmc-zhint dshmc-zphone-notice">{t('zcode.desktopNotice')}</p>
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

function InputDetails({ text, label, open = false }) {
  if (text === null || text === undefined || text === '') return null
  return (
    <details className="dshmc-ztool-detail" open={open}>
      <summary>{label}</summary>
      <pre className="dshmc-ztool-pre">{text}</pre>
    </details>
  )
}

function PermissionCard({ permission, t, busy, submitting, onAnswer }) {
  const options = Array.isArray(permission.options) ? permission.options : []
  return (
    <section className="dshmc-zcard dshmc-zcard-attention" aria-label={t('zcode.permission.title')}>
      <div className="dshmc-zcard-head">
        <div>
          <span className="dshmc-zcard-kicker">{t('zcode.permission.title')}</span>
          <h2 className="dshmc-zcard-title">{permission.toolName || t('zcode.tool.fallback')}</h2>
        </div>
        {permission.riskLevel ? (
          <span className="dshmc-zbadge">
            {`${t('zcode.permission.risk')}: ${riskLabel(permission.riskLevel, t)}`}
          </span>
        ) : null}
      </div>
      {permission.reason ? <p className="dshmc-zcard-text">{permission.reason}</p> : null}
      <InputDetails text={permission.input} label={t('zcode.permission.input')} open />
      <div className="dshmc-zoptions">
        {options.map(option => (
          <button
            key={option.optionId}
            type="button"
            className={`dshmc-zoption-button${option.kind === 'deny' ? ' dshmc-zoption-deny' : ''}`}
            disabled={busy}
            onClick={() => onAnswer(option.optionId)}
          >
            <span className="dshmc-zoption-label">{option.name || option.optionId}</span>
            {option.description ? <span className="dshmc-zoption-note">{option.description}</span> : null}
          </button>
        ))}
      </div>
      {submitting ? <p className="dshmc-zhint">{t('zcode.permission.submitting')}</p> : null}
    </section>
  )
}

function PlanApprovalCard({ pending, t, busy, submitting, onAnswer }) {
  const [feedback, setFeedback] = React.useState('')
  const [localError, setLocalError] = React.useState(null)
  const questions = Array.isArray(pending.questions) ? pending.questions : []
  const questionText = questions[0]?.question || t('zcode.input.planQuestion')

  function approve() {
    setLocalError(null)
    onAnswer({ action: 'accept', content: { answer: 'approve' } })
  }

  function requestChanges() {
    const value = feedback.trim()
    if (!value) {
      setLocalError(t('zcode.input.feedbackRequired'))
      return
    }
    setLocalError(null)
    onAnswer({ action: 'accept', content: { answer: value } })
  }

  return (
    <section className="dshmc-zcard dshmc-zcard-attention" aria-label={t('zcode.input.planTitle')}>
      <div className="dshmc-zcard-head">
        <div>
          <span className="dshmc-zcard-kicker">{t('zcode.input.title')}</span>
          <h2 className="dshmc-zcard-title">{t('zcode.input.planTitle')}</h2>
        </div>
      </div>
      {pending.prompt ? <p className="dshmc-zcard-text">{pending.prompt}</p> : null}
      <p className="dshmc-zcard-text">{questionText}</p>
      <p className="dshmc-zhint">{t('zcode.input.planHint')}</p>
      <InputDetails text={pending.input} label={t('zcode.permission.input')} />
      <div className="dshmc-zcard-actions">
        <button type="button" className="dshmc-button dshmc-button-filled" disabled={busy} onClick={approve}>
          {t('zcode.input.approve')}
        </button>
        <button type="button" className="dshmc-button dshmc-button-outline" disabled={busy}
          onClick={() => onAnswer({ action: 'decline' })}>
          {t('zcode.input.decline')}
        </button>
        <button type="button" className="dshmc-button dshmc-button-ghost" disabled={busy}
          onClick={() => onAnswer({ action: 'cancel' })}>
          {t('zcode.input.cancel')}
        </button>
      </div>
      <div className="dshmc-zfield">
        <label className="dshmc-zlabel" htmlFor={`dshmc-plan-feedback-${pending.requestId}`}>
          {t('zcode.input.feedback')}
        </label>
        <textarea
          id={`dshmc-plan-feedback-${pending.requestId}`}
          className="dshmc-ztextarea"
          value={feedback}
          disabled={busy}
          onChange={event => { setFeedback(event.target.value); setLocalError(null) }}
          placeholder={t('zcode.input.feedback')}
          rows={3}
        />
        <div className="dshmc-zcard-actions">
          <button type="button" className="dshmc-button dshmc-button-outline" disabled={busy} onClick={requestChanges}>
            {t('zcode.input.requestChanges')}
          </button>
        </div>
      </div>
      {localError ? <p className="dshmc-zerrnote" role="alert">{localError}</p> : null}
      {submitting ? <p className="dshmc-zhint">{t('zcode.input.submitting')}</p> : null}
    </section>
  )
}

function QuestionInputCard({ pending, t, busy, submitting, onAnswer }) {
  const questions = Array.isArray(pending.questions) ? pending.questions : []
  const [selected, setSelected] = React.useState({})
  const [other, setOther] = React.useState({})
  const [localError, setLocalError] = React.useState(null)

  function selectSingle(index, value) {
    setSelected(current => ({ ...current, [index]: value }))
    setOther(current => ({ ...current, [index]: '' }))
    setLocalError(null)
  }

  function toggleMulti(index, value, checked) {
    setSelected(current => {
      const values = Array.isArray(current[index]) ? current[index] : []
      const next = checked ? [...values, value] : values.filter(item => item !== value)
      return { ...current, [index]: next }
    })
    setLocalError(null)
  }

  function setOtherValue(index, value, multi) {
    setOther(current => ({ ...current, [index]: value }))
    if (!multi && value.trim()) setSelected(current => ({ ...current, [index]: '' }))
    setLocalError(null)
  }

  function answerFor(index) {
    const typed = (other[index] || '').trim()
    const current = selected[index]
    if (Array.isArray(current)) {
      const values = current.filter(Boolean)
      if (typed) values.push(typed)
      return values.length > 0 ? values : null
    }
    if (typeof current === 'string' && current) return current
    return typed || null
  }

  function submit() {
    const answers = {}
    for (let index = 0; index < questions.length; index += 1) {
      const question = questions[index]
      const answer = answerFor(index)
      if (answer === null || (Array.isArray(answer) && answer.length === 0)) {
        setLocalError(t('zcode.input.questionsRequired'))
        return
      }
      const key = typeof question.question === 'string' && question.question
        ? question.question
        : `question_${index}`
      answers[key] = answer
    }
    setLocalError(null)
    onAnswer({ action: 'accept', content: { answers } })
  }

  return (
    <section className="dshmc-zcard dshmc-zcard-attention" aria-label={t('zcode.input.title')}>
      <div className="dshmc-zcard-head">
        <div>
          <span className="dshmc-zcard-kicker">{t('zcode.input.title')}</span>
          <h2 className="dshmc-zcard-title">{pending.prompt || t('zcode.input.title')}</h2>
        </div>
      </div>
      <InputDetails text={pending.input} label={t('zcode.permission.input')} />
      <div>
        {questions.map((question, index) => {
          const multi = question.multiSelect === true
          const options = Array.isArray(question.options) ? question.options : []
          const selectedValue = selected[index]
          return (
            <fieldset
              className="dshmc-zquestion"
              key={`${question.question || 'question'}-${index}`}
              aria-required="true"
            >
              <legend className="dshmc-zquestion-head">
                {question.header ? <span className="dshmc-zcard-kicker">{question.header}</span> : null}
                <span className="dshmc-zquestion-title">{question.question || ''}</span>
              </legend>
              {options.map((option, optionIndex) => {
                const value = option.value ?? option.label ?? ''
                const checked = multi
                  ? Array.isArray(selectedValue) && selectedValue.includes(value)
                  : selectedValue === value
                const id = `dshmc-question-${pending.requestId}-${index}-${optionIndex}`
                return (
                  <div className="dshmc-zquestion-option" key={`${value}-${optionIndex}`}>
                    <input
                      id={id}
                      type={multi ? 'checkbox' : 'radio'}
                      name={`dshmc-question-${pending.requestId}-${index}`}
                      checked={checked}
                      disabled={busy}
                      onChange={event => {
                        if (multi) toggleMulti(index, value, event.target.checked)
                        else selectSingle(index, value)
                      }}
                    />
                    <div className="dshmc-zquestion-option-text">
                      <label className="dshmc-zquestion-option-label" htmlFor={id}>
                        {option.label || value}
                      </label>
                      {option.description ? <span className="dshmc-zoption-note">{option.description}</span> : null}
                      {option.preview ? (
                        <details className="dshmc-ztool-detail">
                          <summary>{t('zcode.preview')}</summary>
                          <pre className="dshmc-ztool-pre">{option.preview}</pre>
                        </details>
                      ) : null}
                    </div>
                  </div>
                )
              })}
              <input
                className="dshmc-zinput"
                type="text"
                value={other[index] || ''}
                disabled={busy}
                onChange={event => setOtherValue(index, event.target.value, multi)}
                placeholder={t('zcode.input.other')}
                aria-label={`${t('zcode.input.other')}: ${question.question || t('zcode.input.title')}`}
              />
            </fieldset>
          )
        })}
      </div>
      {localError ? <p className="dshmc-zerrnote" role="alert">{localError}</p> : null}
      <div className="dshmc-zcard-actions">
        <button type="button" className="dshmc-button dshmc-button-filled" disabled={busy} onClick={submit}>
          {submitting ? t('zcode.input.submitting') : t('zcode.input.submit')}
        </button>
        <button type="button" className="dshmc-button dshmc-button-outline" disabled={busy}
          onClick={() => onAnswer({ action: 'decline' })}>
          {t('zcode.input.decline')}
        </button>
        <button type="button" className="dshmc-button dshmc-button-ghost" disabled={busy}
          onClick={() => onAnswer({ action: 'cancel' })}>
          {t('zcode.input.cancel')}
        </button>
      </div>
    </section>
  )
}

function McpInputCard({ pending, t, busy, submitting, onAnswer }) {
  const [text, setText] = React.useState('')
  const [localError, setLocalError] = React.useState(null)
  const schema = pending.schema?.requestedSchema

  function submit() {
    let parsed
    try {
      parsed = JSON.parse(text)
    } catch {
      setLocalError(t('zcode.input.invalidJson'))
      return
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      setLocalError(t('zcode.input.invalidJson'))
      return
    }
    setLocalError(null)
    onAnswer({ action: 'accept', content: parsed })
  }

  return (
    <section className="dshmc-zcard dshmc-zcard-attention" aria-label={t('zcode.input.mcpTitle')}>
      <div className="dshmc-zcard-head">
        <div>
          <span className="dshmc-zcard-kicker">{t('zcode.input.title')}</span>
          <h2 className="dshmc-zcard-title">{pending.prompt || t('zcode.input.mcpTitle')}</h2>
        </div>
      </div>
      <p className="dshmc-zcard-text">{t('zcode.input.mcpJson')}</p>
      <InputDetails text={pending.input} label={t('zcode.permission.input')} />
      {schema ? (
        <InputDetails text={JSON.stringify(schema, null, 2)} label={t('zcode.input.mcpSchema')} />
      ) : null}
      <div className="dshmc-zfield">
        <label className="dshmc-zlabel" htmlFor={`dshmc-mcp-json-${pending.requestId}`}>
          {t('zcode.input.mcpJson')}
        </label>
        <textarea
          id={`dshmc-mcp-json-${pending.requestId}`}
          className="dshmc-ztextarea"
          value={text}
          disabled={busy}
          onChange={event => { setText(event.target.value); setLocalError(null) }}
          placeholder="{}"
          rows={4}
        />
      </div>
      {localError ? <p className="dshmc-zerrnote" role="alert">{localError}</p> : null}
      <div className="dshmc-zcard-actions">
        <button type="button" className="dshmc-button dshmc-button-filled" disabled={busy} onClick={submit}>
          {submitting ? t('zcode.input.submitting') : t('zcode.input.submit')}
        </button>
        <button type="button" className="dshmc-button dshmc-button-outline" disabled={busy}
          onClick={() => onAnswer({ action: 'decline' })}>
          {t('zcode.input.decline')}
        </button>
        <button type="button" className="dshmc-button dshmc-button-ghost" disabled={busy}
          onClick={() => onAnswer({ action: 'cancel' })}>
          {t('zcode.input.cancel')}
        </button>
      </div>
    </section>
  )
}

function GenericInputCard({ pending, t, busy, submitting, onAnswer }) {
  const [text, setText] = React.useState('')
  const [localError, setLocalError] = React.useState(null)

  function submit() {
    const value = text.trim()
    if (!value) {
      setLocalError(t('zcode.input.answerRequired'))
      return
    }
    setLocalError(null)
    onAnswer({ action: 'accept', content: { answer: value } })
  }

  return (
    <section className="dshmc-zcard dshmc-zcard-attention" aria-label={t('zcode.input.title')}>
      <div className="dshmc-zcard-head">
        <div>
          <span className="dshmc-zcard-kicker">{t('zcode.input.title')}</span>
          <h2 className="dshmc-zcard-title">{pending.prompt || t('zcode.input.title')}</h2>
        </div>
      </div>
      {!pending.prompt ? <p className="dshmc-zcard-text">{t('zcode.input.unknown')}</p> : null}
      <InputDetails text={pending.input} label={t('zcode.permission.input')} />
      <div className="dshmc-zfield">
        <label className="dshmc-zlabel" htmlFor={`dshmc-generic-answer-${pending.requestId}`}>
          {t('zcode.input.freeTextPlaceholder')}
        </label>
        <textarea
          id={`dshmc-generic-answer-${pending.requestId}`}
          className="dshmc-ztextarea"
          value={text}
          disabled={busy}
          onChange={event => { setText(event.target.value); setLocalError(null) }}
          placeholder={t('zcode.input.freeTextPlaceholder')}
          rows={3}
        />
      </div>
      {localError ? <p className="dshmc-zerrnote" role="alert">{localError}</p> : null}
      <div className="dshmc-zcard-actions">
        <button type="button" className="dshmc-button dshmc-button-filled" disabled={busy} onClick={submit}>
          {submitting ? t('zcode.input.submitting') : t('zcode.input.submit')}
        </button>
        <button type="button" className="dshmc-button dshmc-button-outline" disabled={busy}
          onClick={() => onAnswer({ action: 'decline' })}>
          {t('zcode.input.decline')}
        </button>
        <button type="button" className="dshmc-button dshmc-button-ghost" disabled={busy}
          onClick={() => onAnswer({ action: 'cancel' })}>
          {t('zcode.input.cancel')}
        </button>
      </div>
    </section>
  )
}

function UserInputCard({ pending, t, busy, submitting, onAnswer }) {
  const questions = Array.isArray(pending.questions) ? pending.questions : []
  if (pending.schema?.interaction === 'plan_approval') {
    return (
      <PlanApprovalCard
        pending={pending}
        t={t}
        busy={busy}
        submitting={submitting}
        onAnswer={onAnswer}
      />
    )
  }
  if (pending.schema?.interaction === 'mcp_elicitation') {
    return (
      <McpInputCard
        pending={pending}
        t={t}
        busy={busy}
        submitting={submitting}
        onAnswer={onAnswer}
      />
    )
  }
  if (questions.length > 0) {
    return (
      <QuestionInputCard
        pending={pending}
        t={t}
        busy={busy}
        submitting={submitting}
        onAnswer={onAnswer}
      />
    )
  }
  return (
    <GenericInputCard
      pending={pending}
      t={t}
      busy={busy}
      submitting={submitting}
      onAnswer={onAnswer}
    />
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
  const follow = useFollowLatest(active, messagesSignature(messages), '')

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
              {task.mode ? <span className="dshmc-zmeta-item">{modeLabel(task.mode, t)}</span> : null}
              {task.model ? <span className="dshmc-zmeta-item">{modelName(task.model)}</span> : null}
            </div>
            {task.workspacePath ? (
              <div className="dshmc-zworkspace dshmc-code">{task.workspacePath}</div>
            ) : null}
          </>
        ) : null}
      </header>
      <div className="dshmc-zscroll-wrap">
        <div className="dshmc-zscroll" ref={follow.scrollerRef} onScroll={follow.onScroll}>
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
        {follow.showJump ? (
          <button
            type="button"
            className="dshmc-button dshmc-button-filled dshmc-zjump"
            onClick={follow.jumpToLatest}
          >
            {t('zcode.jumpLatest')}
          </button>
        ) : null}
      </div>
    </>
  )
}

function PhoneList({ active, t, onOpen, onNew }) {
  const fetcher = React.useCallback(signal => getZcodePhoneTasks(signal), [])
  const { state, refresh } = usePolling(active, fetcher)
  const data = state.data
  const unavailable = data?.available === false
  const tasks = Array.isArray(data?.tasks) ? data.tasks : []

  return (
    <div className="dshmc-zscroll">
      <div className="dshmc-ztoolbar">
        <span className="dshmc-zbadge">{t('zcode.phoneBadge')}</span>
        <button className="dshmc-button dshmc-button-ghost" type="button" onClick={refresh}>
          {t('zcode.refresh')}
        </button>
      </div>
      <p className="dshmc-zhint dshmc-zphone-notice">{t('zcode.phoneNotice')}</p>
      {state.phase === 'loading' ? <StateBlock text={t('zcode.phone.loading')} /> : null}
      {state.phase === 'error' ? (
        <StateBlock
          text={t('zcode.phone.loadFailed')}
          error
          action={t('zcode.retry')}
          onAction={refresh}
        />
      ) : null}
      {state.phase === 'ready' && state.error ? (
        <p className="dshmc-zbanner">{t('zcode.refreshFailed')}</p>
      ) : null}
      {state.phase === 'ready' && unavailable ? (
        <StateBlock text={data?.error || t('zcode.phoneUnavailable')} />
      ) : null}
      {state.phase === 'ready' && !unavailable && tasks.length === 0 ? (
        <StateBlock
          text={t('zcode.phoneEmpty')}
          action={t('zcode.newTask')}
          onAction={onNew}
        />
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
                <span className="dshmc-zrow-title">{task.title || t('zcode.phoneUntitled')}</span>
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

function NewPhoneTask({ active, t, onBack, onCreated }) {
  const fetcher = React.useCallback(signal => getZcodePhoneWorkspaces(signal), [])
  const { state, refresh } = useResource(active, fetcher)
  const data = state.data
  const workspaces = React.useMemo(
    () => (Array.isArray(data?.workspaces) ? data.workspaces : []),
    [data],
  )
  const unavailable = data?.available === false
  const [workspacePath, setWorkspacePath] = React.useState('')
  const [mode, setMode] = React.useState('build')
  const [content, setContent] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState(null)

  React.useEffect(() => {
    if (workspaces.length === 0) {
      if (workspacePath) setWorkspacePath('')
      return
    }
    if (!workspaces.some(workspace => workspace.path === workspacePath)) {
      setWorkspacePath(workspaces[0].path)
    }
  }, [workspaces, workspacePath])

  const selectedWorkspace = workspacePath || workspaces[0]?.path || ''

  async function submit(event) {
    event?.preventDefault?.()
    if (busy) return
    if (!selectedWorkspace) {
      setError(t('zcode.newTask.noWorkspaces'))
      return
    }
    if (!content.trim()) {
      setError(t('zcode.newTask.contentRequired'))
      return
    }
    setBusy(true)
    setError(null)
    try {
      const created = await createZcodePhoneTask({ workspacePath: selectedWorkspace, mode })
      const task = created?.task
      if (!task?.id) throw new Error(t('zcode.phone.loadFailed'))
      let sendError = null
      try {
        await sendZcodePhoneInput(task.id, content)
      } catch (sendFailure) {
        sendError = sendFailure?.message || t('zcode.phone.actionFailed')
      }
      onCreated(task.id, sendError, sendError ? content : '')
    } catch (failure) {
      setError(failure?.message || t('zcode.newTask.createFailed'))
      setBusy(false)
    }
  }

  function handleKeyDown(event) {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault()
      void submit()
    }
  }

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
          <h1 className="dshmc-zdetail-title">{t('zcode.newTask.title')}</h1>
          <span className="dshmc-zbadge">{t('zcode.phoneBadge')}</span>
        </div>
      </header>
      <div className="dshmc-zscroll">
        {state.phase === 'loading' ? <StateBlock text={t('zcode.newTask.loadingWorkspaces')} /> : null}
        {state.phase === 'error' ? (
          <StateBlock
            text={t('zcode.newTask.workspacesFailed')}
            error
            action={t('zcode.retry')}
            onAction={refresh}
          />
        ) : null}
        {state.phase === 'ready' && state.error ? (
          <p className="dshmc-zbanner">{t('zcode.refreshFailed')}</p>
        ) : null}
        {state.phase === 'ready' && unavailable ? (
          <StateBlock text={data?.error || t('zcode.phoneUnavailable')} />
        ) : null}
        {state.phase === 'ready' && !unavailable && workspaces.length === 0 ? (
          <StateBlock
            text={t('zcode.newTask.noWorkspaces')}
            action={t('zcode.retry')}
            onAction={refresh}
          />
        ) : null}
        {state.phase === 'ready' && !unavailable && workspaces.length > 0 ? (
          <form className="dshmc-zform" onSubmit={submit}>
            <div className="dshmc-zfield">
              <label className="dshmc-zlabel" htmlFor="dshmc-new-workspace">{t('zcode.newTask.workspace')}</label>
              <select
                id="dshmc-new-workspace"
                className="dshmc-zselect"
                value={selectedWorkspace}
                disabled={busy}
                onChange={event => setWorkspacePath(event.target.value)}
              >
                {!selectedWorkspace ? (
                  <option value="" disabled>{t('zcode.newTask.workspacePlaceholder')}</option>
                ) : null}
                {workspaces.map(workspace => (
                  <option key={workspace.path} value={workspace.path}>
                    {workspace.label || workspaceName(workspace.path)}
                  </option>
                ))}
              </select>
            </div>
            <div className="dshmc-zfield">
              <label className="dshmc-zlabel" htmlFor="dshmc-new-mode">{t('zcode.newTask.mode')}</label>
              <select
                id="dshmc-new-mode"
                className="dshmc-zselect"
                value={mode}
                disabled={busy}
                onChange={event => setMode(event.target.value)}
              >
                {MODES.map(value => (
                  <option key={value} value={value}>{modeLabel(value, t)}</option>
                ))}
              </select>
              <p className="dshmc-zhint">{t('zcode.newTask.modeHint')}</p>
            </div>
            <div className="dshmc-zfield">
              <label className="dshmc-zlabel" htmlFor="dshmc-new-content">{t('zcode.newTask.content')}</label>
              <textarea
                id="dshmc-new-content"
                className="dshmc-ztextarea"
                value={content}
                disabled={busy}
                onChange={event => { setContent(event.target.value); setError(null) }}
                onKeyDown={handleKeyDown}
                placeholder={t('zcode.newTask.contentPlaceholder')}
                rows={5}
              />
            </div>
            {error ? <p className="dshmc-zbanner" role="alert">{error}</p> : null}
            <div className="dshmc-zform-actions">
              <button type="submit" className="dshmc-button dshmc-button-filled" disabled={busy}>
                {busy ? t('zcode.newTask.creating') : t('zcode.newTask.create')}
              </button>
            </div>
          </form>
        ) : null}
      </div>
    </>
  )
}

function PhoneTaskDetail({ id, active, t, onBack, initialError, initialDraft }) {
  const fetcher = React.useCallback(signal => getZcodePhoneTask(id, signal), [id])
  const { state, refresh } = usePolling(active, fetcher)
  const data = state.data
  const task = data?.available ? data.task : null
  const unavailable = data?.available === false
  const [draft, setDraft] = React.useState(initialDraft || '')
  const [firstDraftPending, setFirstDraftPending] = React.useState(Boolean(initialDraft))
  const composerRef = React.useRef(null)
  const [busy, setBusy] = React.useState(null)
  const [sendError, setSendError] = React.useState(initialError || null)
  const [actionError, setActionError] = React.useState(null)

  async function stopTask() {
    if (busy) return
    setBusy('stop')
    setActionError(null)
    try {
      await stopZcodePhoneTask(id)
      refresh()
    } catch (failure) {
      setActionError(failure?.message || t('zcode.phone.actionFailed'))
    } finally {
      setBusy(null)
    }
  }

  async function answerPermission(requestId, optionId) {
    if (busy) return
    setBusy(`permission:${requestId}`)
    setActionError(null)
    try {
      await answerZcodePhonePermission(id, { requestId, optionId })
      refresh()
    } catch (failure) {
      setActionError(failure?.message || t('zcode.permission.failed'))
    } finally {
      setBusy(null)
    }
  }

  async function answerUserInput(pending, answer) {
    if (busy) return
    setBusy(`input:${pending.requestId}`)
    setActionError(null)
    try {
      await answerZcodePhoneUserInput(id, { requestId: pending.requestId, ...answer })
      refresh()
    } catch (failure) {
      setActionError(failure?.message || t('zcode.input.failed'))
    } finally {
      setBusy(null)
    }
  }

  async function sendMessage(event) {
    event?.preventDefault?.()
    if (busy) return
    if (!draft.trim()) {
      setSendError(t('zcode.phone.messageRequired'))
      return
    }
    setBusy('send')
    setSendError(null)
    try {
      await sendZcodePhoneInput(id, draft)
      setDraft('')
      setFirstDraftPending(false)
      refresh()
    } catch (failure) {
      setSendError(failure?.message || t('zcode.phone.actionFailed'))
    } finally {
      setBusy(null)
    }
  }

  function handleDraftKeyDown(event) {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault()
      void sendMessage()
    }
  }

  const title = task?.title || t('zcode.phone.detailFallback')
  const messages = Array.isArray(task?.messages) ? task.messages : []
  const pendingPermissions = Array.isArray(task?.pendingPermissions) ? task.pendingPermissions : []
  const pendingUserInputs = Array.isArray(task?.pendingUserInputs) ? task.pendingUserInputs : []
  const pendingKey = [
    ...pendingPermissions.map(item => item.requestId),
    ...pendingUserInputs.map(item => item.requestId),
  ].join('|')
  const follow = useFollowLatest(active, messagesSignature(messages), pendingKey)

  React.useEffect(() => {
    const element = composerRef.current
    if (!element) return
    element.style.height = 'auto'
    element.style.height = `${Math.min(element.scrollHeight, 140)}px`
  }, [draft])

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
          <div className="dshmc-zdetail-actions">
            {task?.canStop ? (
              <button
                type="button"
                className="dshmc-button dshmc-button-outline dshmc-button-danger"
                disabled={busy !== null}
                onClick={stopTask}
              >
                {busy === 'stop' ? t('zcode.phone.stopping') : t('zcode.phone.stop')}
              </button>
            ) : null}
            <button className="dshmc-button dshmc-button-ghost" type="button" onClick={refresh}>
              {t('zcode.refresh')}
            </button>
          </div>
        </div>
        <div className="dshmc-zdetail-title-row">
          <h1 className="dshmc-zdetail-title">{title}</h1>
          <span className="dshmc-zbadge">{t('zcode.phoneBadge')}</span>
        </div>
        {task ? (
          <>
            <div className="dshmc-zmeta">
              <StatusBadge status={task.status} t={t} />
              {Number.isFinite(task.updatedAt) ? (
                <span className="dshmc-zmeta-item">{formatTime(task.updatedAt)}</span>
              ) : null}
              {task.mode ? <span className="dshmc-zmeta-item">{modeLabel(task.mode, t)}</span> : null}
              {task.model ? <span className="dshmc-zmeta-item">{modelName(task.model)}</span> : null}
            </div>
            {task.workspacePath ? (
              <div className="dshmc-zworkspace dshmc-code">{task.workspacePath}</div>
            ) : null}
          </>
        ) : null}
      </header>
      {task && (task.error || task.syncError || actionError || (state.phase === 'ready' && state.error)) ? (
        <div className="dshmc-zdetail-errors">
          {task.error ? <p className="dshmc-zbanner" role="alert">{task.error}</p> : null}
          {task.syncError ? <p className="dshmc-zbanner" role="alert">{task.syncError}</p> : null}
          {actionError ? <p className="dshmc-zbanner" role="alert">{actionError}</p> : null}
          {state.phase === 'ready' && state.error ? (
            <p className="dshmc-zbanner">{t('zcode.refreshFailed')}</p>
          ) : null}
        </div>
      ) : null}
      <div className="dshmc-zscroll-wrap">
        <div className="dshmc-zscroll" ref={follow.scrollerRef} onScroll={follow.onScroll}>
        {state.phase === 'loading' ? <StateBlock text={t('zcode.phone.loadingDetail')} /> : null}
        {state.phase === 'error' ? (
          <StateBlock
            text={t('zcode.phone.detailFailed')}
            error
            action={t('zcode.retry')}
            onAction={refresh}
          />
        ) : null}
        {state.phase === 'ready' && unavailable ? (
          <StateBlock text={data?.error || t('zcode.phoneUnavailable')} />
        ) : null}
        {state.phase === 'ready' && task ? (
          <>
            {pendingPermissions.map(permission => (
              <PermissionCard
                key={permission.requestId}
                permission={permission}
                t={t}
                busy={busy !== null}
                submitting={busy === `permission:${permission.requestId}`}
                onAnswer={optionId => answerPermission(permission.requestId, optionId)}
              />
            ))}
            {pendingUserInputs.map(pending => (
              <UserInputCard
                key={pending.requestId}
                pending={pending}
                t={t}
                busy={busy !== null}
                submitting={busy === `input:${pending.requestId}`}
                onAnswer={answer => answerUserInput(pending, answer)}
              />
            ))}
            {messages.length === 0 && pendingPermissions.length === 0 && pendingUserInputs.length === 0 ? (
              <StateBlock text={t('zcode.phone.emptyDetail')} />
            ) : null}
            {messages.length > 0 ? (
              <div className="dshmc-zmessages">
                {messages.map(message => <Message key={message.id} message={message} t={t} />)}
              </div>
            ) : null}
          </>
        ) : null}
        </div>
        {follow.showJump ? (
          <button
            type="button"
            className="dshmc-button dshmc-button-filled dshmc-zjump"
            onClick={follow.jumpToLatest}
          >
            {t('zcode.jumpLatest')}
          </button>
        ) : null}
      </div>
      {task ? (
        <form className="dshmc-zcomposer" onSubmit={sendMessage}>
          {firstDraftPending ? (
            <p className="dshmc-note dshmc-warn">{t('zcode.phone.firstMessageNotSent')}</p>
          ) : null}
          {sendError ? <p className="dshmc-zbanner" role="alert">{sendError}</p> : null}
          <div className="dshmc-zcomposer-row">
            <textarea
              ref={composerRef}
              className="dshmc-ztextarea"
              value={draft}
              disabled={!task.canSend || busy !== null}
              onChange={event => { setDraft(event.target.value); setSendError(null) }}
              onKeyDown={handleDraftKeyDown}
              placeholder={t('zcode.phone.composerPlaceholder')}
              aria-label={t('zcode.phone.composerPlaceholder')}
              rows={1}
            />
            <button
              type="submit"
              className="dshmc-button dshmc-button-filled"
              disabled={!task.canSend || busy !== null}
            >
              {busy === 'send' ? t('zcode.phone.sending') : t('zcode.phone.send')}
            </button>
          </div>
        </form>
      ) : null}
    </>
  )
}

function OfficialRemoteCard({ t, value }) {
  return (
    <section className="dshmc-card">
      <h3 className="dshmc-card-title">{t('zcode.official.title')}</h3>
      <p className="dshmc-note">{t('zcode.official.note')}</p>
      {value ? (
        <>
          <div className="dshmc-row">
            <a
              className="dshmc-button dshmc-button-outline"
              href={value}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              {t('zcode.official.open')}
            </a>
          </div>
          <QrCode value={value} label={t('zcode.official.qrLabel')} />
          <p className="dshmc-note">{t('zcode.official.desktopRunning')}</p>
        </>
      ) : (
        <p className="dshmc-note dshmc-warn">{t('zcode.official.notConfigured')}</p>
      )}
    </section>
  )
}

export function ZCodePage({ locale, panelInfo }) {
  const t = useTranslator(locale)
  const active = usePageActive(panelInfo)
  const [tab, setTab] = React.useState('desktop')
  const [selectedId, setSelectedId] = React.useState(null)
  const [phoneId, setPhoneId] = React.useState(null)
  const [creating, setCreating] = React.useState(false)
  const [phoneFlash, setPhoneFlash] = React.useState(null)
  const [phoneDraft, setPhoneDraft] = React.useState('')
  const settingsResource = useResource(active, getSettings)
  const officialRemote = normalizeZcodeOfficialRemoteUrl(
    settingsResource.state.data?.settings?.zcodeOfficialRemoteUrl,
  )

  function openNewTask() {
    setSelectedId(null)
    setPhoneId(null)
    setPhoneFlash(null)
    setPhoneDraft('')
    setTab('phone')
    setCreating(true)
  }

  function openPhoneTask(id) {
    setSelectedId(null)
    setCreating(false)
    setPhoneFlash(null)
    setPhoneDraft('')
    setPhoneId(id)
    setTab('phone')
  }

  function handleCreated(id, sendError, draft) {
    setCreating(false)
    setPhoneFlash(typeof sendError === 'string' && sendError ? sendError : null)
    setPhoneDraft(typeof draft === 'string' ? draft : '')
    setPhoneId(id)
    setTab('phone')
  }

  function closePhoneTask() {
    setPhoneId(null)
    setPhoneFlash(null)
    setPhoneDraft('')
    setTab('phone')
  }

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
        ) : phoneId !== null ? (
          <PhoneTaskDetail
            key={phoneId}
            id={phoneId}
            active={active}
            t={t}
            onBack={closePhoneTask}
            initialError={phoneFlash}
            initialDraft={phoneDraft}
          />
        ) : creating ? (
          <NewPhoneTask
            active={active}
            t={t}
            onBack={() => { setCreating(false); setTab('phone') }}
            onCreated={handleCreated}
          />
        ) : (
          <>
            <header className="dshmc-zhead">
              <h1 className="dshmc-ztitle">{t('zcode.title')}</h1>
              <button className="dshmc-button dshmc-button-outline" type="button" onClick={openNewTask}>
                {t('zcode.newTask')}
              </button>
            </header>
            <OfficialRemoteCard t={t} value={officialRemote} />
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
              <PhoneList active={active} t={t} onOpen={openPhoneTask} onNew={openNewTask} />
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
