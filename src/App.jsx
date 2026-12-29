import './App.css'
import MainLayout from './layouts/MainLayout'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import DestinationsPage from './pages/DestinationsPage'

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
            </Route>
      </Routes>
  )
}

export default App
