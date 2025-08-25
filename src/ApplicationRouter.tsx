import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/home/HomePage'
import NotFound from './pages/NotFoundPage'

export default function ApplicationRouter() {
  return (
    <Router>
      <Routes>
        {/* Ruta por defecto redirige a /home */}
        <Route path="/" element={<Navigate to="/home" replace />} />
        
        {/* Ruta principal del portafolio */}
        <Route path="/home" element={<HomePage />} />
        
        {/* Ruta 404 para páginas no encontradas */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}
