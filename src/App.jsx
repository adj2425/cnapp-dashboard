import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import Header from './components/Header'
import DashboardToolbar from './components/DashboardToolbar'
import CategorySection from './components/CategorySection'
import AddWidgetDrawer from './components/AddWidgetDrawer'
import './App.css'

function App() {
  const { categories, searchQuery } = useSelector((state) => state.dashboard)

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) {
      return categories
        .filter((c) => c.widgets.length > 0 || c.id !== 'ticket')
        .map((c) => ({ ...c, widgets: c.widgets }))
    }

    return categories
      .map((category) => ({
        ...category,
        widgets: category.widgets.filter(
          (w) =>
            w.name.toLowerCase().includes(q) ||
            (w.text && w.text.toLowerCase().includes(q))
        ),
      }))
      .filter((category) => category.widgets.length > 0)
  }, [categories, searchQuery])

  return (
    <div className="app-shell">
      <Header />
      <main className="dashboard-main">
        <DashboardToolbar />
        {filteredCategories.length === 0 ? (
          <p className="no-results">No widgets match “{searchQuery}”.</p>
        ) : (
          filteredCategories.map((category) => (
            <CategorySection
              key={category.id}
              category={category}
              widgets={category.widgets}
            />
          ))
        )}
      </main>
      <AddWidgetDrawer />
    </div>
  )
}

export default App
