import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'

// Componente raíz: envuelve toda la app con el enrutador
function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App