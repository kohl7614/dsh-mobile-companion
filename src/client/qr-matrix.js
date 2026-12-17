import qrcode from 'qrcode-generator'

/** @returns {boolean[][]} dark modules, row-major */
export function qrMatrix(text, errorCorrection = 'M') {
  const qr = qrcode(0, errorCorrection)
  qr.addData(text)
  qr.make()
  const count = qr.getModuleCount()
  const rows = []
  for (let row = 0; row < count; row += 1) {
    const cells = []
    for (let col = 0; col < count; col += 1) cells.push(qr.isDark(row, col))
    rows.push(cells)
  }
  return rows
}

/** Compact SVG path for horizontal runs of dark modules. */
export function qrPathData(rows) {
  let path = ''
  for (let row = 0; row < rows.length; row += 1) {
    let col = 0
    while (col < rows[row].length) {
      if (!rows[row][col]) { col += 1; continue }
      const start = col
      while (col < rows[row].length && rows[row][col]) col += 1
      const length = col - start
      path += `M${start} ${row}h${length}v1h-${length}z`
    }
  }
  return path
}
