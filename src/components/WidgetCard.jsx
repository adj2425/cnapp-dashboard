import { useDispatch } from 'react-redux'
import { removeWidget } from '../store/dashboardSlice'
import DonutChart from './DonutChart'
import StackedBar from './StackedBar'
import EmptyGraph from './EmptyGraph'

export default function WidgetCard({ widget, categoryId }) {
  const dispatch = useDispatch()

  const handleRemove = () => {
    dispatch(removeWidget({ categoryId, widgetId: widget.id }))
  }

  let body = null
  if (widget.type === 'donut') {
    body = <DonutChart data={widget.data} />
  } else if (widget.type === 'stackedBar') {
    body = <StackedBar data={widget.data} />
  } else if (widget.type === 'empty') {
    body = <EmptyGraph />
  } else {
    body = <p className="widget-text">{widget.text}</p>
  }

  return (
    <article className="widget-card">
      <header className="widget-card-head">
        <h3>{widget.name}</h3>
        <button
          type="button"
          className="icon-btn remove-btn"
          aria-label={`Remove ${widget.name}`}
          onClick={handleRemove}
          title="Remove widget"
        >
          ×
        </button>
      </header>
      <div className="widget-card-body">{body}</div>
    </article>
  )
}
