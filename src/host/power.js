import { spawn as nodeSpawn } from 'node:child_process'

/**
 * Keep macOS awake while phone access is enabled.
 * `caffeinate -i -s -w <dsh pid>` exits by itself if Harness exits; we also
 * stop it explicitly when the setting is turned off or the plugin unloads.
 */
export function createPower({
  enabled = true,
  logger = console,
  spawn = nodeSpawn,
  pid = process.pid,
  platform = process.platform,
} = {}) {
  let active = false
  let child = null

  const isEnabled = () => (typeof enabled === 'function' ? !!enabled() : !!enabled)

  function startChild() {
    if (child !== null || platform !== 'darwin') return
    let proc
    try {
      proc = spawn('caffeinate', ['-i', '-s', '-w', String(pid)], { stdio: 'ignore' })
    } catch (error) {
      logger.warn?.(`[mobile-companion] could not start caffeinate: ${error?.message ?? error}`)
      return
    }
    child = proc
    proc?.once?.('error', (error) => {
      if (child === proc) child = null
      logger.warn?.(`[mobile-companion] caffeinate failed: ${error?.message ?? error}`)
    })
    proc?.once?.('exit', (code, signal) => {
      if (child === proc) child = null
      if (active && isEnabled() && code !== 0 && signal !== 'SIGTERM') {
        logger.warn?.(`[mobile-companion] caffeinate exited (code ${code}, signal ${signal})`)
      }
    })
  }

  function stopChild() {
    const proc = child
    child = null
    if (proc === null || proc === undefined) return
    try {
      proc.kill('SIGTERM')
    } catch (error) {
      logger.warn?.(`[mobile-companion] could not stop caffeinate: ${error?.message ?? error}`)
    }
  }

  return {
    start() {
      if (active) return
      active = true
      if (isEnabled()) startChild()
    },
    stop() {
      active = false
      stopChild()
    },
    refresh() {
      if (!active) return
      if (isEnabled()) startChild()
      else stopChild()
    },
  }
}
