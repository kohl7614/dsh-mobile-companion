import React from 'react'
import { sendTestNotification, subscribePush } from './api.js'
import {
  disablePush,
  enablePush,
  getPushState,
  isDesktopPage,
} from './push.js'

function enableErrorKey(error) {
  if (error?.code === 'permission-denied') return 'push.denied'
  if (error?.code === 'ios-install') return 'push.iosInstall'
  if (error?.code === 'unsupported') return 'push.unsupported'
  return 'push.enableFailed'
}

export function NotificationCard({ t, notifier, onToggleNotifier, saving }) {
  const desktop = isDesktopPage()
  const notifierOn = notifier !== false
  const [state, setState] = React.useState({ phase: 'loading' })
  const [busy, setBusy] = React.useState(null)
  const [message, setMessage] = React.useState(null)
  const [reload, setReload] = React.useState(0)
  const mounted = React.useRef(true)

  React.useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
  }, [])

  React.useEffect(() => {
    let alive = true
    async function load() {
      if (desktop) {
        setState({ phase: 'desktop' })
        return
      }
      setMessage(null)
      try {
        const next = await getPushState()
        if (!alive) return
        if (next.phase === 'ready' && next.permission === 'granted'
          && next.subscription && next.keyMatches) {
          try {
            await subscribePush(next.subscription.toJSON())
          } catch {
            if (!alive) return
            next.keyMatches = false
            setMessage({ type: 'error', key: 'push.syncFailed' })
          }
        }
        if (alive) setState(next)
      } catch {
        if (alive) setState({ phase: 'error' })
      }
    }
    void load()
    return () => { alive = false }
  }, [desktop, reload])

  async function onEnable() {
    if (busy) return
    setBusy('enable')
    setMessage(null)
    try {
      const result = await enablePush(state.publicKey)
      if (!mounted.current) return
      setState({
        phase: 'ready',
        permission: 'granted',
        subscribed: true,
        keyMatches: true,
        publicKey: result.publicKey,
        subscription: result.subscription,
      })
      setMessage({ type: 'success', key: 'push.enabled' })
    } catch (error) {
      if (!mounted.current) return
      if (error?.code === 'permission-denied') setReload(value => value + 1)
      else setMessage({ type: 'error', key: enableErrorKey(error) })
    } finally {
      if (mounted.current) setBusy(null)
    }
  }

  async function onTest() {
    if (busy || !state.subscription) return
    setBusy('test')
    setMessage(null)
    try {
      const result = await sendTestNotification(state.subscription.endpoint)
      if (!mounted.current) return
      if (result?.sent > 0) setMessage({ type: 'success', key: 'push.testSent' })
      else setMessage({ type: 'error', key: 'push.testFailed' })
    } catch {
      if (mounted.current) setMessage({ type: 'error', key: 'push.testFailed' })
    } finally {
      if (mounted.current) setBusy(null)
    }
  }

  async function onDisable() {
    if (busy) return
    setBusy('disable')
    setMessage(null)
    try {
      await disablePush()
      if (!mounted.current) return
      setState(current => ({ ...current, subscribed: false, subscription: null, keyMatches: true }))
      setMessage({ type: 'success', key: 'push.disabled' })
    } catch {
      if (mounted.current) setMessage({ type: 'error', key: 'push.disableFailed' })
    } finally {
      if (mounted.current) setBusy(null)
    }
  }

  let content
  if (state.phase === 'desktop') {
    content = <p className="dshmc-note">{t('push.desktop')}</p>
  } else if (state.phase === 'ios-install') {
    content = <p className="dshmc-note">{t('push.iosInstall')}</p>
  } else if (state.phase === 'unsupported') {
    content = <p className="dshmc-note">{t('push.unsupported')}</p>
  } else if (state.phase === 'loading') {
    content = <p className="dshmc-note">{t('push.loading')}</p>
  } else if (state.phase === 'error') {
    content = (
      <>
        <p className="dshmc-note dshmc-error">{t('push.loadFailed')}</p>
        <div className="dshmc-row">
          <button
            className="dshmc-button dshmc-button-outline"
            type="button"
            onClick={() => setReload(value => value + 1)}
          >
            {t('push.retry')}
          </button>
        </div>
      </>
    )
  } else if (state.permission === 'denied') {
    content = <p className="dshmc-note">{t('push.denied')}</p>
  } else {
    const deviceReady = state.permission === 'granted' && state.subscribed && state.keyMatches
    const canDeliver = deviceReady && notifierOn
    const needsRefresh = state.permission === 'granted' && state.subscribed && !state.keyMatches
    const statusText = !notifierOn
      ? t('push.masterOff')
      : canDeliver ? t('push.enabled') : needsRefresh ? t('push.needsRefresh') : t('push.notSubscribed')
    content = (
      <>
        <p className={`dshmc-note${canDeliver ? ' dshmc-success' : !notifierOn ? ' dshmc-warn' : ''}`}>
          {statusText}
        </p>
        <div className="dshmc-row">
          {deviceReady ? (
            <>
              <button
                className="dshmc-button dshmc-button-outline"
                type="button"
                onClick={onTest}
                disabled={busy !== null || !notifierOn}
              >
                {busy === 'test' ? t('push.testing') : t('push.test')}
              </button>
              <button
                className="dshmc-button dshmc-button-ghost"
                type="button"
                onClick={onDisable}
                disabled={busy !== null}
              >
                {busy === 'disable' ? t('push.disabling') : t('push.disable')}
              </button>
            </>
          ) : (
            <button
              className="dshmc-button dshmc-button-filled"
              type="button"
              onClick={onEnable}
              disabled={busy !== null}
            >
              {busy === 'enable'
                ? t('push.enabling')
                : needsRefresh ? t('push.reenable') : t('push.enable')}
            </button>
          )}
        </div>
        {message ? (
          <p className={`dshmc-note ${message.type === 'success' ? 'dshmc-success' : 'dshmc-error'}`}>
            {t(message.key)}
          </p>
        ) : null}
      </>
    )
  }

  return (
    <section className="dshmc-card">
      <h3 className="dshmc-card-title">{t('push.cardTitle')}</h3>
      <p className="dshmc-note">{t('push.hint')}</p>
      {content}
      {typeof notifier === 'boolean' ? (
        <div className="dshmc-option">
          <div className="dshmc-option-text">
            <div className="dshmc-option-title">{t('mobile.notifier')}</div>
            <div className="dshmc-option-note">{t('mobile.notifierNote')}</div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={notifier}
            aria-label={t('mobile.notifier')}
            className="dshmc-switch"
            onClick={onToggleNotifier}
            disabled={saving === true}
          >
            <span className="dshmc-switch-knob" />
          </button>
        </div>
      ) : null}
    </section>
  )
}
