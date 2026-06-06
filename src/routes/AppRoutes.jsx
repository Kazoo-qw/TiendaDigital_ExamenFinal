import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import ProductList from '../features/producto/pages/ProductList'
import ProductDetail from '../features/producto/pages/ProductDetail'
import UserList from '../features/usuarios/pages/UserList'

// Aquí definimos todas las rutas de la aplicación
function AppRoutes() {
  return (
    <Routes>
      {/* El Layout envuelve todas las páginas (header + sidebar) */}
      <Route path="/" element={<MainLayout />}>
        {/* Si alguien entra a "/" lo mandamos directo a productos */}
        <Route index element={<Navigate to="/productos" replace />} />
        <Route path="productos" element={<ProductList />} />
        <Route path="producto/:id" element={<ProductDetail />} />
        <Route path="usuarios" element={<UserList />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes