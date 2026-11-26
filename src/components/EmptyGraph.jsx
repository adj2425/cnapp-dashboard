export default function EmptyGraph() {
  return (
    <div className="empty-graph">
      <svg width="56" height="44" viewBox="0 0 56 44" aria-hidden="true">
        <rect x="4" y="22" width="8" height="16" rx="1.5" fill="#c5ccd6" />
        <rect x="16" y="14" width="8" height="24" rx="1.5" fill="#c5ccd6" />
        <rect x="28" y="8" width="8" height="30" rx="1.5" fill="#c5ccd6" />
        <rect x="40" y="18" width="8" height="20" rx="1.5" fill="#c5ccd6" />
      </svg>
      <p>No Graph data available!</p>
    </div>
  )
}
