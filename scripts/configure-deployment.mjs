import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const PLUGIN_ID = 'mobile-companion'
const PACKAGE_NAME = 'dsh-mobile-companion'
const BRIDGE_PORT = 17861
const WEB_RUNTIME_NAME = '@deepseek-ai/dsh-web-app'
const CONNECTION_NAME = '@deepseek-ai/dsh-client-connection'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

/**
 * Accept the public hostname (or an HTTPS URL) used by the fixed tunnel.
 * Only the origin is deployed; paths, credentials, and non-HTTPS URLs are
 * rejected so the DSH web application and its login cookies stay HTTPS-only.
 */
export function normalizePublicHost(input) {
  const raw = typeof input === 'string' ? input.trim() : ''
  if (!raw) throw new Error('A public host is required')
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`
  let url
  try {
    url = new URL(withScheme)
  } catch {
    throw new Error('The public host is not a valid hostname')
  }
  if (url.protocol !== 'https:') throw new Error('The public endpoint must use HTTPS')
  if (url.username || url.password) throw new Error('The public host must not include credentials')
  if (url.pathname !== '/' || url.search || url.hash) {
    throw new Error('Provide only the public host, without a path, query, or fragment')
  }
  if (!url.hostname) throw new Error('The public host is not a valid hostname')
  return { host: url.host, publicUrl: `${url.origin}/` }
}

function unquoteYamlScalar(value) {
  const trimmed = value.trim()
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1)
  }
  return trimmed
}

/**
 * Read the static trustedHosts list from a profile-owned connection override.
 * The profile patch layer is applied after every bundle layer, so the deploy
 * script includes these hosts in its merged expression and warns when the
 * final profile layer may still replace the connection config.
 */
export function extractConnectionTrustedHosts(source) {
  const result = { hosts: [], dynamic: false, found: false }
  if (typeof source !== 'string') return result
  const entries = []
  let current = null
  for (const line of source.split(/\r?\n/)) {
    if (/^-\s+/.test(line)) {
      if (current) entries.push(current)
      current = [line]
    } else if (current) {
      current.push(line)
    }
  }
  if (current) entries.push(current)

  for (const entry of entries) {
    const head = entry[0].replace(/^-\s+/, '')
    const entryText = `${head}\n${entry.slice(1).join('\n')}`
    const isConnection = /(?:^|\n)\s*id:\s*["']?connection["']?\s*(?:\n|$)/.test(entryText)
      || /(?:^|\n)\s*name:\s*["']?@deepseek-ai\/dsh-client-connection["']?\s*(?:\n|$)/.test(entryText)
    if (!isConnection) continue
    result.found = true
    for (let index = 0; index < entry.length; index += 1) {
      const match = entry[index].match(/^(\s*)trustedHosts:\s*(.*)$/)
      if (!match) continue
      const fieldIndent = match[1].length
      const inline = match[2].trim()
      if (inline.startsWith('!')) {
        result.dynamic = true
        continue
      }
      if (inline) {
        const inner = inline.replace(/^\[/, '').replace(/\]$/, '')
        for (const item of inner.split(',')) {
          const value = unquoteYamlScalar(item)
          if (!value) continue
          if (value.startsWith('!!js')) result.dynamic = true
          else result.hosts.push(value)
        }
        continue
      }
      for (let next = index + 1; next < entry.length; next += 1) {
        const line = entry[next]
        if (!line.trim() || line.trim().startsWith('#')) continue
        if (line.match(/^ */)[0].length <= fieldIndent) break
        const item = line.trim()
        if (!item.startsWith('- ')) {
          if (item.startsWith('!!js')) result.dynamic = true
          continue
        }
        const value = item.slice(2).trim()
        if (value.startsWith('!!js')) result.dynamic = true
        else if (unquoteYamlScalar(value)) result.hosts.push(unquoteYamlScalar(value))
      }
    }
  }
  result.hosts = [...new Set(result.hosts)]
  return result
}

function pluginRow(publicHost) {
  return [
    `    - id: ${PLUGIN_ID}`,
    `      name: ${PACKAGE_NAME}`,
    '      config:',
    ...(publicHost ? [`        publicHost: ${publicHost}`] : []),
    `        bridgePort: ${BRIDGE_PORT}`,
  ].join('\n')
}

/**
 * Generate the bundle patch for the fixed public HTTPS entry. DSH replaces a
 * target row's config wholesale, so the web-runtime constants are restated
 * and the invocation-provided trusted hosts are preserved.
 */
export function buildDeploymentPatch(publicHost, { profileTrustedHosts = [] } = {}) {
  const normalized = normalizePublicHost(publicHost)
  const profileHosts = (Array.isArray(profileTrustedHosts) ? profileTrustedHosts : [])
    .filter(host => typeof host === 'string' && host.trim())
    .map(host => host.trim())
  const trustedHosts = [...new Set([normalized.host, ...profileHosts])]
  const trustedHostsExpression = `[${trustedHosts.map(host => JSON.stringify(host)).join(', ')}, ...(ctx.webStartup.trustedHosts ?? [])]`
  return [
    '# Generated by scripts/configure-deployment.mjs for the fixed public HTTPS entry.',
    '# Re-run the script when the public host changes.',
    '- insert:',
    pluginRow(normalized.host),
    '- id: web-runtime',
    `  name: '${WEB_RUNTIME_NAME}'`,
    '  config:',
    `    publicUrl: ${normalized.publicUrl}`,
    '    surfaceContext: true',
    '    openBrowser: !!js ctx.webStartup.openBrowser',
    '    printUrl: true',
    '- id: connection',
    `  name: '${CONNECTION_NAME}'`,
    '  config:',
    `    trustedHosts: !!js '${trustedHostsExpression}'`,
    '',
  ].join('\n')
}

/**
 * Local/LAN-only patch: install the plugin without touching the DSH web
 * application's public URL or trusted-host policy.
 */
export function buildLocalPatch() {
  return [
    '# Generated by scripts/configure-deployment.mjs in local mode.',
    '# No public URL or trusted-host override is installed in this mode.',
    '- insert:',
    pluginRow(null),
    '',
  ].join('\n')
}

function main() {
  const args = process.argv.slice(2)
  let patch
  if (args.length === 0 || (args.length === 1 && args[0] === '--local')) {
    patch = buildLocalPatch()
  } else if (args.length === 1) {
    const profileDir = process.env.DSH_PROFILE_DIR
      || path.join(os.homedir(), '.dsh', 'profiles', process.env.DSH_PROFILE || 'desktop')
    const profilePatch = path.join(profileDir, 'cordis.patch.yml')
    let profileTrustedHosts = []
    if (fs.existsSync(profilePatch)) {
      const parsed = extractConnectionTrustedHosts(fs.readFileSync(profilePatch, 'utf8'))
      profileTrustedHosts = parsed.hosts
      if (parsed.found) {
        console.warn(
          'Profile connection override detected. The profile layer is applied after bundle layers; '
          + 'make sure the public host is also in that profile trustedHosts list.',
        )
      }
      if (parsed.dynamic) {
        console.warn('Profile connection.trustedHosts uses a dynamic expression; merge the public host into it.')
      }
    }
    patch = buildDeploymentPatch(args[0], { profileTrustedHosts })
  } else {
    throw new Error('Usage: node scripts/configure-deployment.mjs [<public-host> | --local]')
  }
  const target = path.join(ROOT, 'cordis.patch.yml')
  fs.writeFileSync(target, patch, 'utf8')
  console.log(`Wrote ${target}`)
  if (args.length === 1 && args[0] !== '--local') {
    console.log('Next: follow the public HTTPS steps in README (server reverse proxy, Tailscale Funnel, or optional Cloudflare setup), then reinstall/recompose the bundle.')
  } else {
    console.log('Local mode: no public endpoint or trusted-host override is configured.')
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main()
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error))
    process.exitCode = 1
  }
}
