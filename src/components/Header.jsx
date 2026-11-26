import { useDispatch, useSelector } from 'react-redux'
import { setSearchQuery } from '../store/dashboardSlice'

export default function Header() {
  const dispatch = useDispatch()
  const searchQuery = useSelector((state) => state.dashboard.searchQuery)

  return (
    <header className="top-header">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <span>Home</span>
        <span className="sep">&gt;</span>
        <strong>Dashboard V2</strong>
      </nav>

      <div className="search-box">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="#7a8699" strokeWidth="2" />
          <path d="M16.5 16.5L21 21" stroke="#7a8699" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          placeholder="Search anything..."
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          aria-label="Search widgets"
        />
      </div>

      <div className="header-spacer" />
    </header>
  )
}
