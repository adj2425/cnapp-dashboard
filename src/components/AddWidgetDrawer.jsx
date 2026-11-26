import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  addWidget,
  closeDrawer,
  setActiveCategory,
  setCategoryWidgets,
} from '../store/dashboardSlice'

function createWidgetId() {
  return `w-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}

export default function AddWidgetDrawer() {
  const dispatch = useDispatch()
  const { drawerOpen, categories, activeCategoryId, catalog } = useSelector(
    (state) => state.dashboard
  )

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === activeCategoryId) || categories[0],
    [categories, activeCategoryId]
  )

  const catalogList = activeCategory ? catalog[activeCategory.id] || [] : []
  const panelKey = drawerOpen && activeCategory ? activeCategory.id : ''

  const [draftKey, setDraftKey] = useState('')
  const [widgetName, setWidgetName] = useState('')
  const [widgetText, setWidgetText] = useState('')
  const [selectedIds, setSelectedIds] = useState([])
  const [error, setError] = useState('')

  // Reset local draft when drawer opens or category tab changes (not on every widget add)
  if (drawerOpen && activeCategory && draftKey !== panelKey) {
    setDraftKey(panelKey)
    setWidgetName('')
    setWidgetText('')
    setError('')
    setSelectedIds(activeCategory.widgets.map((w) => w.id))
  }

  if (!drawerOpen || !activeCategory) return null

  const handleToggle = (widgetId) => {
    setSelectedIds((prev) =>
      prev.includes(widgetId)
        ? prev.filter((id) => id !== widgetId)
        : [...prev, widgetId]
    )
  }

  const handleConfirm = () => {
    dispatch(
      setCategoryWidgets({
        categoryId: activeCategory.id,
        widgetIds: selectedIds,
      })
    )

    if (widgetName.trim()) {
      dispatch(
        addWidget({
          categoryId: activeCategory.id,
          id: createWidgetId(),
          name: widgetName.trim(),
          text: widgetText.trim(),
        })
      )
    }

    setError('')
    setDraftKey('')
    dispatch(closeDrawer())
  }

  const handleCancel = () => {
    setDraftKey('')
    dispatch(closeDrawer())
  }

  const handleAddNow = (e) => {
    e.preventDefault()
    if (!widgetName.trim()) {
      setError('Please enter a widget name.')
      return
    }

    const newId = createWidgetId()
    dispatch(
      addWidget({
        categoryId: activeCategory.id,
        id: newId,
        name: widgetName.trim(),
        text: widgetText.trim(),
      })
    )
    setSelectedIds((prev) => [...prev, newId])
    setWidgetName('')
    setWidgetText('')
    setError('')
  }

  return (
    <>
      <div className="drawer-overlay" onClick={handleCancel} />
      <aside className="add-widget-drawer" role="dialog" aria-label="Add Widget">
        <header className="drawer-header">
          <h2>Add Widget</h2>
          <button
            type="button"
            className="icon-btn light"
            aria-label="Close"
            onClick={handleCancel}
          >
            ×
          </button>
        </header>

        <div className="drawer-body">
          <p className="drawer-hint">
            Personalise your dashboard by adding the following widget
          </p>

          <div className="drawer-tabs" role="tablist">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={cat.id === activeCategory.id}
                className={cat.id === activeCategory.id ? 'tab active' : 'tab'}
                onClick={() => dispatch(setActiveCategory(cat.id))}
              >
                {cat.tabLabel}
              </button>
            ))}
          </div>

          <div className="widget-checklist">
            {catalogList.length === 0 && (
              <p className="muted">No widgets in this category yet. Create one below.</p>
            )}
            {catalogList.map((widget) => (
              <label key={widget.id} className="check-row">
                <input
                  type="checkbox"
                  checked={selectedIds.includes(widget.id)}
                  onChange={() => handleToggle(widget.id)}
                />
                <span>{widget.name}</span>
              </label>
            ))}
          </div>

          <form className="new-widget-form" onSubmit={handleAddNow}>
            <h3>Create new widget</h3>
            <label>
              Widget name
              <input
                type="text"
                value={widgetName}
                onChange={(e) => setWidgetName(e.target.value)}
                placeholder="e.g. Compliance Score"
              />
            </label>
            <label>
              Widget text
              <textarea
                rows={3}
                value={widgetText}
                onChange={(e) => setWidgetText(e.target.value)}
                placeholder="Short description or random text"
              />
            </label>
            {error && <p className="form-error">{error}</p>}
            <button type="submit" className="btn-secondary form-add-btn">
              + Add to {activeCategory.tabLabel}
            </button>
          </form>
        </div>

        <footer className="drawer-footer">
          <button type="button" className="btn-secondary" onClick={handleCancel}>
            Cancel
          </button>
          <button type="button" className="btn-primary" onClick={handleConfirm}>
            Confirm
          </button>
        </footer>
      </aside>
    </>
  )
}
