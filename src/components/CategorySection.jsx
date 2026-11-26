import { useDispatch } from 'react-redux'
import { openDrawer } from '../store/dashboardSlice'
import WidgetCard from './WidgetCard'

export default function CategorySection({ category, widgets }) {
  const dispatch = useDispatch()

  return (
    <section className="category-section">
      <h2 className="category-title">{category.name}</h2>
      <div className="widget-grid">
        {widgets.map((widget) => (
          <WidgetCard key={widget.id} widget={widget} categoryId={category.id} />
        ))}
        <button
          type="button"
          className="add-widget-tile"
          onClick={() => dispatch(openDrawer(category.id))}
        >
          + Add Widget
        </button>
      </div>
    </section>
  )
}
