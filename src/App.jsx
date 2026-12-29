import './App.css'
import MainLayout from './layouts/MainLayout'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import DestinationsPage from './pages/DestinationsPage'
import DestinationPage from './pages/DestinationPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <Routes>

      <Route path="/" element={<MainLayout />}>
        <Route
          index
          element={<HomePage />}
        />
        <Route
          path="destinations"
          element={<DestinationsPage />}
        />
        <Route
          path="destinations/:id"
          element={<DestinationPage />}
        />
        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Route>
    </Routes>
  )
}

export default App
