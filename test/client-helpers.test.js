import test from 'node:test'
import assert from 'node:assert/strict'
import { qrMatrix, qrPathData } from '../src/client/qr-matrix.js'
import { urlBase64ToUint8Array } from '../src/client/push.js'

test('QR matrix is square and renders a compact path', () => {
  const rows = qrMatrix('https://dsh.example.com/?login=qr#one-time-ticket')
  assert.ok(rows.length >= 21)
  assert.ok(rows.every(row => row.length === rows.length))
  assert.equal(rows[0][0], true)
  assert.equal(rows[0][rows.length - 1], true)
  const path = qrPathData(rows)
  assert.match(path, /^M/)
  assert.ok(path.length > 100)
})

test('VAPID application server keys decode from base64url', () => {
  assert.deepEqual(Array.from(urlBase64ToUint8Array('AQID')), [1, 2, 3])
  assert.deepEqual(Array.from(urlBase64ToUint8Array('-_8')), [251, 255])
  assert.throws(() => urlBase64ToUint8Array(''))
})
