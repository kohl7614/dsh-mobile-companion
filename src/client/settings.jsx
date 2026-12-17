import React from 'react'
import { NS } from './locales.js'
import { getSettings, updateSettings } from './api.js'
import { NotificationCard } from './notification-card.jsx'
import { QrCode } from './qr.jsx'
import { styles } from './styles.js'

const DEFAULT_POLL_MS = 2000

function useTranslator(locale) {
  React.useSyncExternalStore(locale.subscribe, locale.snapshot, locale.snapshot)
  return locale.bind(NS)
}

function resultOf(result) {
  if (result && typeof result === 'object' && 'ok' in result) {
    if (result.ok) return { ok: true, value: result.value }
    return { ok: false, code: result.error?.code }
  }
  return { ok: true, value: result }
}

function availabilityKey(availability) {
  if (availability === 'available') return 'remote.available'
  if (availability === 'unreachable-host') return 'remote.unreachable'
  if (availability === 'untrusted-host') return 'remote.untrusted'
  return 'remote.unknown'
}

async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // fall through to the selection fallback
  }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const copied = document.execCommand('copy')
    area.remove()
    return copied
  } catch {
    return false
  }
}

export function MobileCompanionSettings({ remote, locale }) {
  const t = useTranslator(locale)
  const mounted = React.useRef(true)
  React.useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
  }, [])

  const [deployment, setDeployment] = React.useState(null)
  const [deploymentPhase, setDeploymentPhase] = React.useState('loading')
  const [deploymentError, setDeploymentError] = React.useState(false)
  const [refreshToken, setRefreshToken] = React.useState(0)
  const available = deploymentPhase === 'ready' && deployment?.availability === 'available'

  React.useEffect(() => {
    let alive = true
    setDeploymentPhase('loading')
    setDeploymentError(false)
    ;(async () => {
      try {
        const result = resultOf(await remote.status(null))
        if (!alive) return
        if (result.ok) {
          setDeployment(result.value)
          setDeploymentPhase('ready')
        } else {
          setDeploymentPhase('error')
          setDeploymentError(true)
        }
      } catch {
        if (alive) {
          setDeploymentPhase('error')
          setDeploymentError(true)
        }
      }
    })()
    return () => { alive = false }
  }, [remote, refreshToken])

  const [ticket, setTicket] = React.useState(null)
  const [creating, setCreating] = React.useState(false)
  const [createError, setCreateError] = React.useState(false)
  const ticketIdRef = React.useRef(null)
  React.useEffect(() => { ticketIdRef.current = ticket?.id ?? null }, [ticket])
  React.useEffect(() => () => {
    const id = ticketIdRef.current
    if (id !== null && id !== undefined) {
      void Promise.resolve(remote.cancel(id)).catch(() => {})
    }
  }, [remote])

  React.useEffect(() => {
    if (available) return
    const id = ticketIdRef.current
    setTicket(null)
    ticketIdRef.current = null
    if (id !== null && id !== undefined) {
      void Promise.resolve(remote.cancel(id)).catch(() => {})
    }
  }, [available, remote])

  async function createTicket() {
    if (!available || creating) return
    setCreateError(false)
    setCreating(true)
    try {
      const result = resultOf(await remote.create())
      if (!mounted.current) return
      if (result.ok) setTicket(result.value)
      else setCreateError(true)
    } catch {
      if (mounted.current) setCreateError(true)
    } finally {
      if (mounted.current) setCreating(false)
    }
  }

  const [remaining, setRemaining] = React.useState(0)
  React.useEffect(() => {
    if (!ticket) {
      setRemaining(0)
      return undefined
    }
    const ticketId = ticket.id
    const deadline = Date.now() + ticket.lifetimeMs
    const tick = () => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
      setRemaining(left)
      if (left <= 0) {
        setTicket(current => (current?.id === ticketId ? null : current))
      }
    }
    tick()
    const timer = setInterval(tick, 500)
    return () => clearInterval(timer)
  }, [ticket])

  const [copyState, setCopyState] = React.useState('idle')
  const [copyError, setCopyError] = React.useState(false)
  const copyTimer = React.useRef(null)
  React.useEffect(() => () => {
    if (copyTimer.current !== null) clearTimeout(copyTimer.current)
  }, [])

  async function copyLoginLink() {
    if (copyState === 'working') return
    setCopyError(false)
    setCopyState('working')
    try {
      const result = resultOf(await remote.loginUrl())
      if (!mounted.current) return
      if (!result.ok) {
        setCopyState('idle')
        setCopyError(true)
        return
      }
      const copied = await copyText(result.value)
      if (!mounted.current) return
      if (!copied) {
        setCopyState('idle')
        setCopyError(true)
        return
      }
      setCopyState('copied')
      if (copyTimer.current !== null) clearTimeout(copyTimer.current)
      copyTimer.current = setTimeout(() => {
        if (mounted.current) setCopyState('idle')
      }, 2500)
    } catch {
      if (mounted.current) {
        setCopyState('idle')
        setCopyError(true)
      }
    }
  }

  const [pairing, setPairing] = React.useState({ phase: 'loading', requests: [], error: false })
  const [pairingRefresh, setPairingRefresh] = React.useState(0)
  const [deciding, setDeciding] = React.useState(null)
  const [pairingActionError, setPairingActionError] = React.useState(false)

  React.useEffect(() => {
    let alive = true
    let timer = null
    let interval = DEFAULT_POLL_MS
    const controller = new AbortController()
    setPairing(current => ({ ...current, phase: 'loading', error: false }))

    async function poll() {
      try {
        const result = resultOf(await remote.pairingRequests(controller.signal))
        if (!alive) return
        if (result.ok) {
          const value = result.value
          setPairing({
            phase: 'ready',
            requests: Array.isArray(value?.requests) ? value.requests : [],
            error: false,
          })
          if (Number.isFinite(value?.pollIntervalMs)) interval = Math.max(1000, value.pollIntervalMs)
        } else if (!controller.signal.aborted) {
          setPairing(current => ({ ...current, phase: 'ready', error: true }))
        }
      } catch {
        if (alive && !controller.signal.aborted) {
          setPairing(current => ({ ...current, phase: 'ready', error: true }))
        }
      }
      if (alive) timer = setTimeout(poll, interval)
    }
    void poll()
    return () => {
      alive = false
      if (timer !== null) clearTimeout(timer)
      controller.abort()
    }
  }, [remote, pairingRefresh])

  async function decide(id, decision) {
    if (deciding !== null) return
    setPairingActionError(false)
    setDeciding(id)
    try {
      const controller = new AbortController()
      const result = resultOf(await remote.decidePairing(id, decision, controller.signal))
      if (!mounted.current) return
      if (result.ok && (result.value === 'approved' || result.value === 'denied')) {
        setPairing(current => ({ ...current, requests: current.requests.filter(item => item.id !== id) }))
      } else if (!result.ok) {
        setPairingActionError(true)
      }
      setPairingRefresh(value => value + 1)
    } catch {
      if (mounted.current) setPairingActionError(true)
    } finally {
      if (mounted.current) setDeciding(null)
    }
  }

  const [phoneSettings, setPhoneSettings] = React.useState({ phase: 'loading', data: null, error: false })
  const [saving, setSaving] = React.useState(false)
  const [saveError, setSaveError] = React.useState(false)
  React.useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        const data = await getSettings()
        if (alive) setPhoneSettings({ phase: 'ready', data, error: false })
      } catch {
        if (alive) setPhoneSettings({ phase: 'ready', data: null, error: true })
      }
    })()
    return () => { alive = false }
  }, [])

  async function saveSetting(key, value) {
    if (saving || !phoneSettings.data) return
    setSaving(true)
    setSaveError(false)
    try {
      const data = await updateSettings({ [key]: value })
      if (!mounted.current) return
      setPhoneSettings({ phase: 'ready', data, error: false })
    } catch {
      if (mounted.current) setSaveError(true)
    } finally {
      if (mounted.current) setSaving(false)
    }
  }

  async function toggleKeepAwake() {
    if (!phoneSettings.data) return
    await saveSetting('keepAwake', !phoneSettings.data.settings.keepAwake)
  }

  async function toggleNotifier() {
    if (!phoneSettings.data) return
    await saveSetting('notifier', !phoneSettings.data.settings.notifier)
  }

  const deploymentUrl = deployment?.url
  const bridge = phoneSettings.data?.bridge
  const bridgeText = bridge?.listening
    ? `${t('mobile.bridgeRunning')} 127.0.0.1:${bridge.port}`
    : bridge?.error
      ? `${t('mobile.bridgeError')} (${bridge.error})`
      : t('mobile.bridgeStopped')

  return (
    <div className="dshmc-settings">
      <style>{styles}</style>
      <div className="dshmc-heading">
        <h2 className="dshmc-title">{t('settings.title')}</h2>
        <p className="dshmc-description">{t('settings.description')}</p>
      </div>

      <section className="dshmc-card">
        <div className="dshmc-card-head">
          <h3 className="dshmc-card-title">{t('remote.card')}</h3>
          <button
            className="dshmc-button dshmc-button-ghost"
            type="button"
            onClick={() => setRefreshToken(value => value + 1)}
          >
            {t('remote.refresh')}
          </button>
        </div>
        {deploymentPhase === 'loading' ? (
          <p className="dshmc-note">{t('remote.loading')}</p>
        ) : deploymentPhase === 'error' ? (
          <p className="dshmc-note dshmc-error">{deploymentError ? t('remote.unknown') : t('remote.unknown')}</p>
        ) : (
          <>
            {deploymentUrl ? (
              <div className="dshmc-code">{deploymentUrl}</div>
            ) : (
              <p className="dshmc-note">{t('remote.none')}</p>
            )}
            <p className={`dshmc-note${available ? ' dshmc-success' : ''}`}>
              {t(availabilityKey(deployment?.availability))}
            </p>
            {ticket && available ? (
              <div className="dshmc-stack">
                <QrCode value={ticket.url} label={t('remote.qrLabel')} />
                <p className="dshmc-note">{t('remote.scanHint')}</p>
                <p className="dshmc-note">{t('remote.expires')} {remaining}s</p>
              </div>
            ) : null}
            <div className="dshmc-row">
              <button
                className="dshmc-button dshmc-button-filled"
                type="button"
                onClick={createTicket}
                disabled={!available || creating}
              >
                {creating ? t('remote.creating') : ticket ? t('remote.newQr') : t('remote.createQr')}
              </button>
              <button
                className="dshmc-button dshmc-button-outline"
                type="button"
                onClick={copyLoginLink}
                disabled={!available || !deployment?.loginUrlAllowed || copyState === 'working'}
              >
                {copyState === 'copied' ? t('remote.copied') : copyState === 'working' ? t('remote.copying') : t('remote.copyLogin')}
              </button>
            </div>
            {createError ? <p className="dshmc-note dshmc-error">{t('remote.createFailed')}</p> : null}
            {copyError ? (
              <p className="dshmc-note dshmc-error">
                {deployment?.loginUrlAllowed === false ? t('remote.copyLoginUnavailable') : t('remote.copyFailed')}
              </p>
            ) : null}
            <p className="dshmc-note">{t('remote.linkHint')}</p>
            <p className="dshmc-note">{t('remote.pwaHint')}</p>
          </>
        )}
      </section>

      <NotificationCard
        t={t}
        notifier={phoneSettings.data?.settings?.notifier}
        onToggleNotifier={toggleNotifier}
        saving={saving}
      />

      <section className="dshmc-card">
        <h3 className="dshmc-card-title">{t('pairing.card')}</h3>
        <p className="dshmc-note">{t('pairing.hint')}</p>
        {pairing.phase === 'loading' ? (
          <p className="dshmc-note">{t('pairing.loading')}</p>
        ) : pairing.requests.length === 0 ? (
          <p className="dshmc-note">{t('pairing.empty')}</p>
        ) : (
          <div className="dshmc-pairs">
            {pairing.requests.map(request => (
              <div className="dshmc-pair" key={request.id}>
                <div className="dshmc-row-between">
                  <div>
                    <div className="dshmc-note">{t('pairing.code')}</div>
                    <div className="dshmc-pair-code">{request.code}</div>
                    {request.sourceIp || request.authority ? (
                      <div className="dshmc-note dshmc-code">
                        {t('pairing.source')}: {request.sourceIp ?? ''}{request.authority ? ` · ${request.authority}` : ''}
                      </div>
                    ) : null}
                  </div>
                  <div className="dshmc-row">
                    <button
                      className="dshmc-button dshmc-button-outline"
                      type="button"
                      onClick={() => decide(request.id, 'deny')}
                      disabled={deciding !== null}
                    >
                      {t('pairing.deny')}
                    </button>
                    <button
                      className="dshmc-button dshmc-button-filled"
                      type="button"
                      onClick={() => decide(request.id, 'allow')}
                      disabled={deciding !== null}
                    >
                      {t('pairing.allow')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {pairing.error ? <p className="dshmc-note dshmc-error">{t('pairing.readFailed')}</p> : null}
        {pairingActionError ? <p className="dshmc-note dshmc-error">{t('pairing.failed')}</p> : null}
      </section>

      <section className="dshmc-card">
        <h3 className="dshmc-card-title">{t('mobile.card')}</h3>
        {phoneSettings.phase === 'loading' ? (
          <p className="dshmc-note">{t('mobile.settingsLoading')}</p>
        ) : phoneSettings.error || !phoneSettings.data ? (
          <p className="dshmc-note dshmc-error">{t('mobile.settingsFailed')}</p>
        ) : (
          <>
            <div className="dshmc-option">
              <div className="dshmc-option-text">
                <div className="dshmc-option-title">{t('mobile.keepAwake')}</div>
                <div className="dshmc-option-note">{t('mobile.keepAwakeNote')}</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={phoneSettings.data.settings.keepAwake}
                aria-label={t('mobile.keepAwake')}
                className="dshmc-switch"
                onClick={toggleKeepAwake}
                disabled={saving}
              >
                <span className="dshmc-switch-knob" />
              </button>
            </div>
            <div className="dshmc-row dshmc-note">
              <span>{t('mobile.bridge')}:</span>
              <span className={bridge?.error ? 'dshmc-error' : 'dshmc-code'}>{bridgeText}</span>
            </div>
            {saveError ? <p className="dshmc-note dshmc-error">{t('mobile.saveFailed')}</p> : null}
          </>
        )}
      </section>
    </div>
  )
}
