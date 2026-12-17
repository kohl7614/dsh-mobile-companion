import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

export const TUNNEL_NAME = 'dsh-mobile-companion'
export const BRIDGE_PORT = 17861
export const LAUNCH_AGENT_LABEL = 'com.deepseek.dsh-mobile-companion.cloudflared'

const DEFAULT_CLOUDFLARED = '/opt/homebrew/bin/cloudflared'
const CONFIG_NAME = `${TUNNEL_NAME}.yml`

function fail(message) {
  throw new Error(message)
}

export function validateHostname(zoneInput, hostnameInput) {
  const zone = String(zoneInput ?? '').trim().toLowerCase().replace(/\.$/, '')
  const hostname = String(hostnameInput ?? '').trim().toLowerCase().replace(/\.$/, '')
  if (!zone || !hostname) fail('Zone and hostname are required')
  if (!/^[a-z0-9.-]+$/.test(zone)) fail('Zone must be an ASCII DNS name')
  if (!/^[a-z0-9.-]+$/.test(hostname)) fail('Hostname must be an ASCII DNS name')
  if (hostname !== zone && !hostname.endsWith(`.${zone}`)) {
    fail(`Hostname ${hostname} is not inside Cloudflare zone ${zone}`)
  }
  return { zone, hostname }
}

export function renderCloudflaredConfig({ tunnelId, credentialsFile, hostname, service }) {
  if (!tunnelId) fail('A tunnel id is required')
  if (!credentialsFile) fail('A tunnel credentials path is required')
  if (!hostname) fail('A hostname is required')
  const upstream = service || `http://127.0.0.1:${BRIDGE_PORT}`
  return [
    `tunnel: ${tunnelId}`,
    `credentials-file: ${credentialsFile}`,
    'ingress:',
    `  - hostname: ${hostname}`,
    `    service: ${upstream}`,
    '  - service: http_status:404',
    '',
  ].join('\n')
}

function xmlEscape(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

export function renderLaunchAgent({ label, cloudflaredPath, configPath, stdoutPath, stderrPath }) {
  const args = [
    cloudflaredPath,
    'tunnel',
    '--config',
    configPath,
    'run',
  ]
  const argumentXml = args.map(value => `      <string>${xmlEscape(value)}</string>`).join('\n')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
    '<plist version="1.0">',
    '<dict>',
    '  <key>Label</key>',
    `  <string>${xmlEscape(label)}</string>`,
    '  <key>ProgramArguments</key>',
    '  <array>',
    argumentXml,
    '  </array>',
    '  <key>RunAtLoad</key>',
    '  <true/>',
    '  <key>KeepAlive</key>',
    '  <true/>',
    '  <key>StandardOutPath</key>',
    `  <string>${xmlEscape(stdoutPath)}</string>`,
    '  <key>StandardErrorPath</key>',
    `  <string>${xmlEscape(stderrPath)}</string>`,
    '</dict>',
    '</plist>',
    '',
  ].join('\n')
}

function findCloudflared() {
  const configured = typeof process.env.CLOUDFLARED === 'string' ? process.env.CLOUDFLARED.trim() : ''
  const candidates = [
    configured,
    DEFAULT_CLOUDFLARED,
    '/usr/local/bin/cloudflared',
    ...(process.env.PATH || '').split(path.delimiter).map(dir => dir ? path.join(dir, 'cloudflared') : ''),
  ].filter(Boolean)
  for (const candidate of candidates) {
    try {
      if (fs.statSync(candidate).isFile()) return candidate
    } catch {
      // Try the next candidate.
    }
  }
  fail('cloudflared was not found. Install it with Homebrew or set CLOUDFLARED.')
}

function run(command, args, options = {}) {
  return execFileSync(command, args, {
    encoding: 'utf8',
    stdio: options.inherit ? 'inherit' : ['ignore', 'pipe', 'pipe'],
  })
}

function listTunnels(cloudflared) {
  const output = run(cloudflared, ['tunnel', 'list', '--output', 'json'])
  const trimmed = output.trim()
  const start = trimmed.indexOf('[')
  if (start < 0) throw new Error('cloudflared did not return a tunnel list')
  try {
    const parsed = JSON.parse(trimmed.slice(start))
    return Array.isArray(parsed) ? parsed : []
  } catch {
    throw new Error('Could not parse the cloudflared tunnel list')
  }
}

function ensureTunnel(cloudflared) {
  let tunnels = listTunnels(cloudflared)
  let tunnel = tunnels.find(value => value && value.name === TUNNEL_NAME)
  if (!tunnel) {
    try {
      run(cloudflared, ['tunnel', 'create', TUNNEL_NAME], { inherit: true })
    } catch {
      throw new Error('cloudflared could not create the named tunnel. Check the Cloudflare login and try again.')
    }
    tunnels = listTunnels(cloudflared)
    tunnel = tunnels.find(value => value && value.name === TUNNEL_NAME)
  }
  if (!tunnel) throw new Error('The named tunnel was not found after creation')
  const tunnelId = tunnel.id || tunnel.uuid
  if (!tunnelId) throw new Error('cloudflared returned a tunnel without an id')
  return String(tunnelId)
}

function writeLaunchAgent({ home, cloudflaredPath, configPath }) {
  const agentsDir = path.join(home, 'Library', 'LaunchAgents')
  const logsDir = path.join(home, 'Library', 'Logs')
  fs.mkdirSync(agentsDir, { recursive: true })
  fs.mkdirSync(logsDir, { recursive: true })
  const plistPath = path.join(agentsDir, `${LAUNCH_AGENT_LABEL}.plist`)
  const stdoutPath = path.join(logsDir, 'dsh-mobile-companion-cloudflared.out.log')
  const stderrPath = path.join(logsDir, 'dsh-mobile-companion-cloudflared.err.log')
  const plist = renderLaunchAgent({
    label: LAUNCH_AGENT_LABEL,
    cloudflaredPath,
    configPath,
    stdoutPath,
    stderrPath,
  })
  fs.writeFileSync(plistPath, plist, { encoding: 'utf8', mode: 0o600 })
  const domain = `gui/${typeof process.getuid === 'function' ? process.getuid() : ''}`
  try {
    execFileSync('launchctl', ['bootout', domain, plistPath], { stdio: 'ignore' })
  } catch {
    // The agent was not loaded yet.
  }
  execFileSync('launchctl', ['bootstrap', domain, plistPath], { stdio: 'inherit' })
  return plistPath
}

function main() {
  const args = process.argv.slice(2)
  if (args.length !== 2) fail('Usage: node scripts/setup-cloudflare.mjs <zone> <hostname>')
  const { zone, hostname } = validateHostname(args[0], args[1])
  const cloudflared = findCloudflared()
  const home = os.homedir()
  const certPath = process.env.TUNNEL_ORIGIN_CERT || path.join(home, '.cloudflared', 'cert.pem')
  if (!fs.existsSync(certPath)) {
    fail(`Cloudflare login is required first. Run: cloudflared tunnel login\nExpected certificate: ${certPath}`)
  }
  const tunnelId = ensureTunnel(cloudflared)
  run(cloudflared, ['tunnel', 'route', 'dns', '--overwrite-dns', tunnelId, hostname], { inherit: true })
  const credentialsFile = path.join(home, '.cloudflared', `${tunnelId}.json`)
  if (!fs.existsSync(credentialsFile)) {
    fail(`The tunnel credentials file is missing: ${credentialsFile}`)
  }
  const configPath = path.join(home, '.cloudflared', CONFIG_NAME)
  const config = renderCloudflaredConfig({
    tunnelId,
    credentialsFile,
    hostname,
    service: `http://127.0.0.1:${BRIDGE_PORT}`,
  })
  fs.writeFileSync(configPath, config, { encoding: 'utf8', mode: 0o600 })
  const plistPath = writeLaunchAgent({ home, cloudflaredPath: cloudflared, configPath })
  console.log(`Tunnel ${TUNNEL_NAME} (${tunnelId}) routes ${hostname} -> http://127.0.0.1:${BRIDGE_PORT}`)
  console.log(`Wrote ${configPath}`)
  console.log(`Loaded ${plistPath} in ${zone}`)
  console.log(`Next: node scripts/configure-deployment.mjs ${hostname}, then reinstall or recompose the bundle.`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main()
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error))
    process.exitCode = 1
  }
}
