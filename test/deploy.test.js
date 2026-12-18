import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  buildDeploymentPatch,
  buildLocalPatch,
  extractConnectionTrustedHosts,
  normalizePublicHost,
} from '../scripts/configure-deployment.mjs'
import {
  renderCloudflaredConfig,
  renderLaunchAgent,
  validateHostname,
} from '../scripts/setup-cloudflare.mjs'
import {
  funnelArgs,
  parseTailscaleStatus,
} from '../scripts/setup-tailscale-funnel.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('normalizes an HTTPS public host for deployment', () => {
  assert.deepEqual(normalizePublicHost('example.com'), {
    host: 'example.com',
    publicUrl: 'https://example.com/',
  })
  assert.deepEqual(normalizePublicHost('https://dsh.example.com/'), {
    host: 'dsh.example.com',
    publicUrl: 'https://dsh.example.com/',
  })
  assert.throws(() => normalizePublicHost('http://example.com'), /HTTPS/)
  assert.throws(() => normalizePublicHost('https://example.com/path'), /host/)
  assert.throws(() => normalizePublicHost(''), /host/)
})

test('public deployment keeps DSH web runtime constants and trusts the public host', () => {
  const patch = buildDeploymentPatch('example.com')
  assert.match(patch, /id: mobile-companion/)
  assert.match(patch, /name: dsh-mobile-companion/)
  assert.match(patch, /publicHost: example\.com/)
  assert.match(patch, /bridgePort: 17861/)
  assert.match(patch, /id: web-runtime/)
  assert.match(patch, /name: '@deepseek-ai\/dsh-web-app'/)
  assert.match(patch, /publicUrl: https:\/\/example\.com\//)
  assert.match(patch, /surfaceContext: true/)
  assert.match(patch, /openBrowser: !!js ctx\.webStartup\.openBrowser/)
  assert.match(patch, /printUrl: true/)
  assert.match(patch, /id: connection/)
  assert.match(patch, /name: '@deepseek-ai\/dsh-client-connection'/)
  assert.match(patch, /trustedHosts: !!js/)
  assert.match(patch, /"example\.com"/)
  assert.match(patch, /ctx\.webStartup\.trustedHosts/)
  assert.ok(!patch.includes('/Users/'))
})

test('public deployment merges existing profile trusted hosts into the connection expression', () => {
  const patch = buildDeploymentPatch('new.example.com', {
    profileTrustedHosts: ['old.example.com', 'localhost:4000'],
  })
  assert.match(
    patch,
    /trustedHosts: !!js '\["new\.example\.com", "old\.example\.com", "localhost:4000", \.\.\.\(ctx\.webStartup\.trustedHosts \?\? \[\]\)\]'/,
  )
})

test('reads static trusted hosts from a profile connection override', () => {
  const source = [
    '- id: locale',
    '  name: "@deepseek-ai/dsh-client-locale"',
    '  config:',
    '    preference: zh',
    '- id: connection',
    '  name: "@deepseek-ai/dsh-client-connection"',
    '  config:',
    '    trustedHosts:',
    '      - existing.example.com',
    '      - "quoted.example.com"',
  ].join('\n')
  const parsed = extractConnectionTrustedHosts(source)
  assert.equal(parsed.found, true)
  assert.equal(parsed.dynamic, false)
  assert.deepEqual(parsed.hosts, ['existing.example.com', 'quoted.example.com'])
})

test('flags a dynamic profile trusted-host expression instead of guessing', () => {
  const source = [
    '- id: connection',
    '  name: "@deepseek-ai/dsh-client-connection"',
    '  config:',
    "    trustedHosts: !!js '[...(ctx.webStartup.trustedHosts ?? []), \"old.example.com\"]'",
  ].join('\n')
  const parsed = extractConnectionTrustedHosts(source)
  assert.equal(parsed.found, true)
  assert.equal(parsed.dynamic, true)
  assert.deepEqual(parsed.hosts, [])
})

test('local deployment adds the plugin row without changing the DSH public URL', () => {
  const patch = buildLocalPatch()
  assert.match(patch, /id: mobile-companion/)
  assert.match(patch, /name: dsh-mobile-companion/)
  assert.match(patch, /bridgePort: 17861/)
  assert.ok(!patch.includes('publicHost'))
  assert.ok(!patch.includes('web-runtime'))
  assert.ok(!patch.includes('connection'))
})

test('Cloudflare hostname validation stays inside the provided zone', () => {
  assert.deepEqual(validateHostname('Example.com.', 'dsh.example.com.'), {
    zone: 'example.com',
    hostname: 'dsh.example.com',
  })
  assert.throws(() => validateHostname('example.com', 'example.org'), /inside Cloudflare zone/)
  assert.throws(() => validateHostname('', 'dsh.example.com'), /required/)
})

test('Tailscale Funnel uses the MagicDNS node name and the local bridge port', () => {
  assert.deepEqual(
    parseTailscaleStatus(JSON.stringify({
      Self: { DNSName: 'mac.tail1234.ts.net.', Online: true },
    })),
    { host: 'mac.tail1234.ts.net' },
  )
  assert.deepEqual(funnelArgs(), ['funnel', '--bg', '17861'])
  assert.deepEqual(funnelArgs(18888), ['funnel', '--bg', '18888'])
})

test('Tailscale Funnel refuses missing or non-ts.net names and offline nodes', () => {
  assert.throws(
    () => parseTailscaleStatus(JSON.stringify({ Self: { DNSName: '', Online: true } })),
    /MagicDNS/,
  )
  assert.throws(
    () => parseTailscaleStatus(JSON.stringify({ Self: { DNSName: 'mac.example.com.', Online: true } })),
    /ts\.net/,
  )
  assert.throws(
    () => parseTailscaleStatus(JSON.stringify({
      Self: { DNSName: 'mac.tail1234.ts.net.', Online: false },
    })),
    /online/,
  )
  assert.throws(() => parseTailscaleStatus('not json'), /Tailscale status/)
})

test('Cloudflare config routes the hostname to the local fixed bridge', () => {
  const config = renderCloudflaredConfig({
    tunnelId: 'tunnel-123',
    credentialsFile: '/Users/test/.cloudflared/tunnel-123.json',
    hostname: 'dsh.example.com',
  })
  assert.match(config, /^tunnel: tunnel-123$/m)
  assert.match(config, /^credentials-file: \/Users\/test\/\.cloudflared\/tunnel-123\.json$/m)
  assert.match(config, /^  - hostname: dsh\.example\.com$/m)
  assert.match(config, /^    service: http:\/\/127\.0\.0\.1:17861$/m)
  assert.match(config, /^  - service: http_status:404$/m)
})

test('Cloudflare LaunchAgent runs the dedicated tunnel config at login', () => {
  const plist = renderLaunchAgent({
    label: 'com.example.mobile-companion',
    cloudflaredPath: '/opt/homebrew/bin/cloudflared',
    configPath: '/Users/test/.cloudflared/dsh-mobile-companion.yml',
    stdoutPath: '/Users/test/Library/Logs/out.log',
    stderrPath: '/Users/test/Library/Logs/err.log',
  })
  assert.match(plist, /<key>RunAtLoad<\/key>/)
  assert.match(plist, /<key>KeepAlive<\/key>/)
  assert.match(plist, /<string>\/opt\/homebrew\/bin\/cloudflared<\/string>/)
  assert.match(plist, /<string>tunnel<\/string>/)
  assert.match(plist, /<string>--config<\/string>/)
  assert.match(plist, /<string>\/Users\/test\/\.cloudflared\/dsh-mobile-companion\.yml<\/string>/)
  assert.match(plist, /<string>run<\/string>/)
  assert.match(plist, /com\.example\.mobile-companion/)
})

test('bundle display metadata, detail documents, icon, and preview are present', () => {
  for (const locale of ['en', 'zh']) {
    const meta = JSON.parse(fs.readFileSync(path.join(ROOT, 'locale', `${locale}.json`), 'utf8')).meta
    assert.ok(meta.title)
    assert.ok(meta.description.length > 40)
    assert.match(meta.detail, /^docs\/DETAIL(?:\.zh)?\.md$/)
    assert.equal(fs.existsSync(path.join(ROOT, meta.detail)), true)
  }
  const icon = fs.readFileSync(path.join(ROOT, 'icon.svg'), 'utf8')
  assert.match(icon, /^<svg /)
  assert.ok(icon.length < 256 * 1024)
  for (const forbidden of ['<script', '<style', '<text', '<image', '<foreignObject']) {
    assert.equal(icon.includes(forbidden), false)
  }
  const preview = fs.readFileSync(path.join(ROOT, 'docs', 'preview.svg'), 'utf8')
  assert.match(preview, /width="640" height="300" viewBox="0 0 640 300"/)
  for (const forbidden of ['<script', '<style', '<text', '<image', '<foreignObject']) {
    assert.equal(preview.includes(forbidden), false)
  }
  for (const detail of ['docs/DETAIL.md', 'docs/DETAIL.zh.md']) {
    const lines = fs.readFileSync(path.join(ROOT, detail), 'utf8').trim().split('\n')
    assert.equal(lines.length, 1)
    assert.match(lines[0], /^!\[.+\]\(preview\.svg\)$/)
  }
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8')
  assert.match(readme, /^# 手机伴侣/m)
  assert.match(readme, /自建服务器反向代理/)
  assert.match(readme, /dsh\.example\.com/)
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
  assert.match(pkg.engines.dsh, /^\^0\.3\.0/)
  assert.equal(pkg.files.includes('docs'), true)
  assert.equal(pkg.files.includes('cordis.patch.yml'), true)
  assert.equal(pkg.files.includes('deploy'), true)
  for (const file of [
    'deploy/nginx-dsh-mobile.conf',
    'deploy/com.deepseek.dsh-mobile-companion.revtunnel.plist',
    'deploy/revtunnel-loop.sh',
  ]) {
    assert.equal(fs.existsSync(path.join(ROOT, file)), true)
  }
  const currentPatch = fs.readFileSync(path.join(ROOT, 'cordis.patch.yml'), 'utf8')
  assert.match(currentPatch, /name: dsh-mobile-companion/)
  assert.equal(currentPatch.includes('publicHost'), false)
  assert.match(readme, /\[MIT\]\(LICENSE\)/)
  assert.equal(fs.existsSync(path.join(ROOT, 'LICENSE')), true)
})
