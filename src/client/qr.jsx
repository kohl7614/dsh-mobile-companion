import React from 'react'
import { qrMatrix, qrPathData } from './qr-matrix.js'

export function QrCode({ value, label }) {
  const { path, count } = React.useMemo(() => {
    const rows = qrMatrix(value)
    return { path: qrPathData(rows), count: rows.length }
  }, [value])
  const margin = 4
  const side = count + margin * 2
  return (
    <div className="dshmc-qr-frame">
      <svg
        className="dshmc-qr"
        viewBox={`0 0 ${side} ${side}`}
        role="img"
        aria-label={label}
        shapeRendering="crispEdges"
      >
        <rect x="0" y="0" width={side} height={side} fill="#ffffff" />
        <path d={path} fill="#000000" transform={`translate(${margin} ${margin})`} />
      </svg>
    </div>
  )
}
