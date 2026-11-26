import { createSlice, nanoid } from '@reduxjs/toolkit'
import dashboardData from '../data/dashboardData.json'

function buildCatalog(categories) {
  const catalog = {}
  categories.forEach((category) => {
    catalog[category.id] = category.widgets.map((widget) => ({ ...widget }))
  })
  return catalog
}

const initialState = {
  categories: dashboardData.categories.map((c) => ({
    ...c,
    widgets: c.widgets.map((w) => ({ ...w })),
  })),
  catalog: buildCatalog(dashboardData.categories),
  searchQuery: '',
  drawerOpen: false,
  activeCategoryId: null,
  timeRange: 'Last 2 days',
}

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload
    },
    openDrawer(state, action) {
      state.drawerOpen = true
      state.activeCategoryId = action.payload || state.categories[0]?.id || null
    },
    closeDrawer(state) {
      state.drawerOpen = false
    },
    setActiveCategory(state, action) {
      state.activeCategoryId = action.payload
    },
    setTimeRange(state, action) {
      state.timeRange = action.payload
    },
    addWidget(state, action) {
      const { categoryId, name, text, id } = action.payload
      const category = state.categories.find((c) => c.id === categoryId)
      if (!category || !name?.trim()) return

      const widget = {
        id: id || `w-${nanoid(8)}`,
        name: name.trim(),
        text: text?.trim() || 'Random widget text for assignment purposes.',
        type: 'text',
        data: null,
      }

      category.widgets.push(widget)
      if (!state.catalog[categoryId]) state.catalog[categoryId] = []
      state.catalog[categoryId].push({ ...widget })
    },
    removeWidget(state, action) {
      const { categoryId, widgetId } = action.payload
      const category = state.categories.find((c) => c.id === categoryId)
      if (!category) return
      category.widgets = category.widgets.filter((w) => w.id !== widgetId)
    },
    setCategoryWidgets(state, action) {
      const { categoryId, widgetIds } = action.payload
      const category = state.categories.find((c) => c.id === categoryId)
      if (!category) return

      const catalogList = state.catalog[categoryId] || []
      category.widgets = widgetIds
        .map((id) => catalogList.find((w) => w.id === id))
        .filter(Boolean)
        .map((w) => ({ ...w }))
    },
  },
})

export const {
  setSearchQuery,
  openDrawer,
  closeDrawer,
  setActiveCategory,
  setTimeRange,
  addWidget,
  removeWidget,
  setCategoryWidgets,
} = dashboardSlice.actions

export default dashboardSlice.reducer
