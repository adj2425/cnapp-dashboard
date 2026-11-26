function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  }
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle)
  const end = polarToCartesian(cx, cy, r, startAngle)
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1'
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`
}

export default function DonutChart({ data }) {
  if (!data?.items?.length) return null

  const sum = data.items.reduce((acc, item) => acc + item.value, 0) || 1
  const size = 118
  const cx = size / 2
  const cy = size / 2
  const radius = 42
  const stroke = 18

  const segments = data.items.reduce((acc, item) => {
    const start = acc.length ? acc[acc.length - 1].end : 0
    const sweep = (item.value / sum) * 360
    const end = start + Math.max(sweep, 0.01)
    acc.push({
      ...item,
      start,
      end,
      path: describeArc(cx, cy, radius, start, end >= 360 ? 359.99 : end),
    })
    return acc
  }, [])

  return (
    <div className="donut-wrap">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#e8edf5" strokeWidth={stroke} />
        {segments.map((seg) => (
          <path
            key={seg.name}
            d={seg.path}
            fill="none"
            stroke={seg.color}
            strokeWidth={stroke}
            strokeLinecap="butt"
          />
        ))}
        <text x={cx} y={cy - 4} textAnchor="middle" className="donut-total">
          {data.total.toLocaleString()}
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle" className="donut-label">
          {data.label}
        </text>
      </svg>
      <ul className="chart-legend">
        {data.items.map((item) => (
          <li key={item.name}>
            <span className="dot" style={{ background: item.color }} />
            {item.name} ({item.value})
          </li>
        ))}
      </ul>
    </div>
  )
}
