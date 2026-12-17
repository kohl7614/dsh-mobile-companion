import os from 'node:os'
import path from 'node:path'
import { createBridge } from './bridge.js'
import { createApi } from './api.js'
import { registerRoutes } from './routes.js'
import { createStore } from './state.js'

export const inject = ['webServer']

function dshHome() {
  return process.env.DSH_HOME || path.join(os.homedir(), '.dsh')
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
  const bridge = createBridge({
    port: bridgePort,
    targetPort: () => ctx.webServer.port,
    logger,
  })
  const api = createApi({ store, bridge, publicHost, config, logger })
  const disposeRoutes = registerRoutes(ctx, api, { logger })

  ctx.effect(() => () => { disposeRoutes() }, 'mobile-companion: routes')
  ctx.effect(() => {
    void bridge.start().then(
      port => logger.info?.(`[mobile-companion] loopback bridge listening on 127.0.0.1:${port} -> Harness web server`),
      error => logger.warn?.(`[mobile-companion] bridge did not start: ${error?.message ?? error}`),
    )
    return () => { void bridge.stop() }
  }, 'mobile-companion: bridge')
}
