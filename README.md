# CNAPP Dashboard

Frontend assignment — dynamic CNAPP-style dashboard built with **React** and **Redux Toolkit**.

## Features

- Dashboard built from JSON (`src/data/dashboardData.json`) with categories and widgets
- Add widgets to a category (name + text)
- Remove widgets with the × icon on each card
- Add Widget side panel: category tabs, checkbox list to show/hide widgets, Confirm / Cancel
- Search across all widgets from the top search bar
- Local state management via Redux Toolkit (no backend)

## Tech stack

- React (Vite)
- Redux Toolkit + React Redux

## Run locally

### Prerequisites

- Node.js 18+ and npm

### Steps

```bash
# 1. Go into the project folder
cd cnapp-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Other commands

```bash
# Production build
npm run build

# Preview the production build
npm run preview
```

## Project structure

```
src/
  data/dashboardData.json   # Categories + widgets (JSON source)
  store/                    # Redux store & slice (add/remove/search)
  components/               # UI pieces (header, cards, charts, drawer)
  App.jsx                   # Dashboard layout
```
