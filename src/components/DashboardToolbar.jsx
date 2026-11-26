import { useDispatch, useSelector } from 'react-redux'
import { openDrawer, setTimeRange } from '../store/dashboardSlice'

export default function DashboardToolbar() {
  const dispatch = useDispatch()
  const timeRange = useSelector((state) => state.dashboard.timeRange)

  return (
    <div className="dashboard-toolbar">
      <h1>CNAPP Dashboard</h1>
      <div className="toolbar-actions">
        <button
          type="button"
          className="btn-outline"
          onClick={() => dispatch(openDrawer())}
        >
          Add Widget <span>+</span>
        </button>
        <button type="button" className="icon-btn outline" aria-label="Refresh" title="Refresh">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M20 12a8 8 0 1 1-2.3-5.6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path d="M20 4v5h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" className="icon-btn outline" aria-label="More options" title="More">
          ⋮
        </button>
        <label className="time-filter">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
            <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <select
            value={timeRange}
            onChange={(e) => dispatch(setTimeRange(e.target.value))}
            aria-label="Time range"
          >
            <option>Last 2 days</option>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
          </select>
        </label>
      </div>
    </div>
  )
}
