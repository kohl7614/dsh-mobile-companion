import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import net from 'node:net'
import { createBridge } from '../src/host/bridge.js'

function listen(server) {
  return new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => resolve(server.address().port))
  })
}

function close(server) {
  return new Promise((resolve) => server.close(() => resolve()))
}

function request(port, options = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request({
      host: '127.0.0.1', port, method: 'GET', path: '/hello?x=1',
      headers: {
        host: 'dsh.example.com',
        origin: 'https://dsh.example.com',
        cookie: 'session=abc',
        ...options.headers,
      },
    }, (res) => {
      let body = ''
      res.setEncoding('utf8')
      res.on('data', chunk => { body += chunk })
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }))
    })
    req.on('error', reject)
    req.end()
  })
}

test('HTTP bridge forwards method, path, and trust-sensitive headers', async () => {
  let seen
  const target = http.createServer((req, res) => {
    seen = { method: req.method, url: req.url, headers: req.headers }
    res.writeHead(201, { 'content-type': 'text/plain', 'x-target': 'ok' })
    res.end('from-target')
  })
  const targetPort = await listen(target)
  const bridge = createBridge({ targetPort: () => targetPort, port: 0 })
  try {
    const bridgePort = await bridge.start()
    assert.equal(bridge.status().listening, true)
    const res = await request(bridgePort)
    assert.equal(res.status, 201)
    assert.equal(res.headers['x-target'], 'ok')
    assert.equal(res.body, 'from-target')
    assert.equal(seen.method, 'GET')
    assert.equal(seen.url, '/hello?x=1')
    assert.equal(seen.headers.host, 'dsh.example.com')
    assert.equal(seen.headers.origin, 'https://dsh.example.com')
    assert.equal(seen.headers.cookie, 'session=abc')
  } finally {
    await bridge.stop()
    await close(target)
  }
})

test('upgrade bridge preserves headers and is bidirectional', { timeout: 8000 }, async () => {
  let seenUpgrade
  const target = http.createServer()
  const targetSockets = new Set()
  target.on('connection', socket => {
    targetSockets.add(socket)
    socket.once('close', () => targetSockets.delete(socket))
  })
  target.on('upgrade', (req, socket) => {
    seenUpgrade = req.headers
    socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n\r\n')
    socket.write('hello')
    socket.on('data', chunk => socket.write(chunk))
  })
  const targetPort = await listen(target)
  const bridge = createBridge({ targetPort: () => targetPort, port: 0 })
  let client
  try {
    const bridgePort = await bridge.start()
    client = net.connect({ host: '127.0.0.1', port: bridgePort })
    const seen = []
    await new Promise((resolve, reject) => {
      client.once('connect', () => {
        client.write([
          'GET /ws HTTP/1.1',
          'Host: dsh.example.com',
          'Origin: https://dsh.example.com',
          'Cookie: session=abc',
          'Upgrade: websocket',
          'Connection: Upgrade',
          'Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==',
          'Sec-WebSocket-Version: 13',
          '', '',
        ].join('\r\n'))
      })
      const timer = setTimeout(() => reject(new Error('upgrade timed out')), 3000)
      client.on('data', (chunk) => {
        seen.push(chunk.toString('utf8'))
        if (seen.join('').includes('hello')) {
          client.write('ping')
        }
        if (seen.join('').includes('ping')) {
          clearTimeout(timer)
          resolve()
        }
      })
      client.once('error', reject)
    })
    const joined = seen.join('')
    assert.match(joined, /^HTTP\/1\.1 101/, 'upgrade response is relayed')
    assert.match(joined, /hello/)
    assert.match(joined, /ping/)
    assert.equal(seenUpgrade.host, 'dsh.example.com')
    assert.equal(seenUpgrade.origin, 'https://dsh.example.com')
    assert.equal(seenUpgrade.cookie, 'session=abc')
  } finally {
    client?.destroy()
    await bridge.stop()
    for (const socket of targetSockets) socket.destroy()
    await close(target)
  }
})

test('stop during start closes the pending listener', async () => {
  const bridge = createBridge({ targetPort: () => 1, port: 0 })
  const starting = bridge.start()
  await bridge.stop()
  await starting
  assert.equal(bridge.status().listening, false)
})
