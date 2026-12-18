import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

export const BRIDGE_PORT = 17861

const TAILSCALE_CANDIDATES = [
  '/Applications/Tailscale.app/Contents/MacOS/Tailscale',
  '/opt/homebrew/bin/tailscale',
  '/usr/local/bin/tailscale',
]

function fail(message) {
  throw new Error(message)
}

export function funnelArgs(port = BRIDGE_PORT) {
  return ['funnel', '--bg', String(port)]
}

/**
 * Read the Tailscale node name used for the public Funnel URL.
 * Funnel requires MagicDNS and HTTPS certificates for a *.ts.net name.
 */
export function parseTailscaleStatus(input) {
  let status
  if (typeof input === 'string') {
    try {
      status = JSON.parse(input)
    } catch {
      fail('Could not parse Tailscale status output. Run `tailscale status --json` first.')
    }
  } else {
    status = input
  }
  const self = status && typeof status === 'object' ? status.Self : null
  if (!self || typeof self !== 'object') fail('Tailscale status did not include the local node.')
  const dnsName = typeof self.DNSName === 'string' ? self.DNSName.trim().replace(/\.$/, '') : ''
  if (!dnsName) {
    fail('Tailscale MagicDNS is not ready. Enable MagicDNS and HTTPS certificates in the tailnet admin console, then retry.')
  }
  const host = dnsName.toLowerCase()
  if (!host.endsWith('.ts.net')) {
    fail(`Tailscale Funnel requires a *.ts.net MagicDNS name; got ${host}.`)
  }
  if (self.Online === false) {
    fail('The Tailscale node is not online. Connect the Tailscale app on this Mac, then retry.')
  }
  return { host }
}

function findTailscale() {
  const configured = typeof process.env.TAILSCALE === 'string' ? process.env.TAILSCALE.trim() : ''
  const pathCandidates = (process.env.PATH || '').split(path.delimiter)
    .filter(Boolean)
    .map(dir => path.join(dir, 'tailscale'))
  const candidates = [configured, ...TAILSCALE_CANDIDATES, ...pathCandidates].filter(Boolean)
  for (const candidate of candidates) {
    try {
      if (fs.statSync(candidate).isFile()) return candidate
    } catch {
      // Try the next candidate.
    }
  }
  fail('Tailscale CLI was not found. Install Tailscale for macOS (the direct download, not the Mac App Store build) or set TAILSCALE.')
}

function run(command, args, options = {}) {
  return execFileSync(command, args, {
    encoding: 'utf8',
    stdio: options.inherit ? 'inherit' : ['ignore', 'pipe', 'pipe'],
  })
}

function main() {
  const tailscale = findTailscale()
  let status
  try {
    status = run(tailscale, ['status', '--json'])
  } catch {
    fail('Could not read Tailscale status. Open Tailscale and sign in to your tailnet, then retry.')
  }
  const { host } = parseTailscaleStatus(status)
  try {
    run(tailscale, funnelArgs(), { inherit: true })
  } catch {
    fail(
      'Tailscale Funnel could not be enabled. In the Tailscale admin console enable HTTPS certificates '
      + 'and allow Funnel for this node (nodeAttrs funnel), then retry.',
    )
  }
  console.log(`Tailscale Funnel: https://${host}/ -> http://127.0.0.1:${BRIDGE_PORT}`)
  console.log(`Next: node scripts/configure-deployment.mjs ${host}, then reinstall/recompose the bundle.`)
  console.log('The phone does not need Tailscale. Keep the Mac awake and Tailscale connected while using it.')
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main()
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error))
    process.exitCode = 1
  }
}
