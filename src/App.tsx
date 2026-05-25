import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import DeckView from './pages/DeckView'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/deck/:id" element={<DeckView />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
