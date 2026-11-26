export default function StackedBar({ data }) {
  if (!data?.items?.length) return null

  const sum = data.items.reduce((acc, item) => acc + item.value, 0) || 1

  return (
    <div className="stacked-wrap">
      <p className="stacked-total">
        <strong>{data.total.toLocaleString()}</strong> {data.label}
      </p>
      <div className="stacked-bar" role="img" aria-label={data.label}>
        {data.items.map((item) => (
          <div
            key={item.name}
            className="stacked-seg"
            style={{
              width: `${(item.value / sum) * 100}%`,
              background: item.color,
            }}
            title={`${item.name}: ${item.value}`}
          />
        ))}
      </div>
      <ul className="chart-legend stacked-legend">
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
