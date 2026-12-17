import os from 'node:os'
import path from 'node:path'
import { createBridge } from './bridge.js'
import { createApi } from './api.js'
import { createNotifier, installNotifications } from './notifications.js'
import { createPower } from './power.js'
import { createPush } from './push.js'
import { registerRoutes } from './routes.js'
import { serviceWorkerSource } from './service-worker.js'
import { createStore } from './state.js'
import { createZcodeReader } from './zcode-read.js'
import { createDesktopTaskWatcher } from './zcode-watch.js'

export const inject = ['webServer']

function dshHome() {
  return process.env.DSH_HOME || path.join(os.homedir(), '.dsh')
}

function zcodeRootOf(config) {
  const configured = typeof config.zcodeRoot === 'string' ? config.zcodeRoot.trim() : ''
  if (configured === '') return path.join(os.homedir(), '.zcode')
  if (configured === '~') return os.homedir()
  if (configured.startsWith('~/')) return path.join(os.homedir(), configured.slice(2))
  return path.resolve(configured)
}

export function apply(ctx, config = {}) {
  const logger = ctx.logger ?? console
  const publicHost = typeof config.publicHost === 'string' && config.publicHost.trim() !== ''
    ? config.publicHost.trim()
    : null
  const bridgePort = Number.isInteger(config.bridgePort) && config.bridgePort > 0 ? config.bridgePort : 17861

  const store = createStore({
    dir: path.join(dshHome(), 'state', 'dsh-mobile-companion'),
    logger,
  })
  const push = createPush({ store, publicHost, logger })
  const notifier = createNotifier({ store, push, logger })
  const power = createPower({
    enabled: () => store.get().settings.keepAwake,
    logger,
  })
  const zcode = createZcodeReader({ root: zcodeRootOf(config), logger })
  const bridge = createBridge({
    port: bridgePort,
    targetPort: () => ctx.webServer.port,
    logger,
  })
  const api = createApi({ store, bridge, publicHost, push, power, zcode, config, logger })
  const disposeRoutes = registerRoutes(ctx, api, { serviceWorkerSource, logger })

  async function resolveTitle(sessionId, session) {
    try {
      const titleService = ctx.get?.('sessionTitle')
      if (titleService && session) {
        const snapshot = titleService.get(session)
        if (snapshot?.title) return snapshot.title
      }
    } catch {}
    if (typeof sessionId === 'string' && sessionId.length > 0) {
      try {
        const query = ctx.get?.('sessionQuery')
        if (query && typeof query.readTitle === 'function') {
          const snapshot = await query.readTitle(sessionId)
          if (snapshot?.title) return snapshot.title
        }
      } catch {}
    }
    return 'Harness'
  }

  ctx.effect(() => () => { disposeRoutes() }, 'mobile-companion: routes')
  ctx.effect(() => installNotifications({
    ctx,
    push,
    store,
    logger,
    resolveTitle,
  }), 'mobile-companion: notifications')
  ctx.effect(() => {
    power.start()
    return () => { power.stop() }
  }, 'mobile-companion: keep-awake')
  ctx.effect(() => {
    const watcher = createDesktopTaskWatcher({ reader: zcode, notify: notifier, logger })
    return () => { watcher.stop() }
  }, 'mobile-companion: zcode watcher')
  ctx.effect(() => {
    void bridge.start().then(
      port => logger.info?.(`[mobile-companion] loopback bridge listening on 127.0.0.1:${port} -> Harness web server`),
      error => logger.warn?.(`[mobile-companion] bridge did not start: ${error?.message ?? error}`),
    )
    return () => { void bridge.stop() }
  }, 'mobile-companion: bridge')
}
