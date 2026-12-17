import test from 'node:test'
import assert from 'node:assert/strict'
import { qrMatrix, qrPathData } from '../src/client/qr-matrix.js'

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
