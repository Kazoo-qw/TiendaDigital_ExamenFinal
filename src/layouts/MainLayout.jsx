import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import './MainLayout.css'

function MainLayout() {
  // Estado para abrir o cerrar el menú lateral con el botón hamburguesa
  const [sidebarAbierto, setSidebarAbierto] = useState(true)

  // Hook para navegar entre páginas al hacer clic en el sidebar
  const navigate = useNavigate()

  // Sirve para saber en qué ruta estamos y resaltar el item activo
  const location = useLocation()

  const toggleSidebar = () => {
    setSidebarAbierto(!sidebarAbierto)
  }

  return (
    <div className="layout-container">

      {/* ===== BARRA SUPERIOR AZUL ===== */}
      <header className="layout-header">
        <button className="hamburger-btn" onClick={toggleSidebar}>
          {/* Ícono de menú hamburguesa en SVG */}
          <svg viewBox="0 0 24 24" className="hamburger-icono">
            <path fill="white" d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
          </svg>
        </button>
        <span className="header-texto">0192586 - Jesus | 0192666 - Abdul</span>
      </header>

      {/* ===== FILA PRINCIPAL (sidebar + contenido) ===== */}
      <div className="layout-body">

        {/* ===== MENÚ LATERAL ===== */}
        {sidebarAbierto && (
          <aside className="layout-sidebar">
            <ul className="sidebar-nav">

              {/* Opción: Productos */}
              <li
                className={`sidebar-item ${location.pathname.includes('producto') ? 'sidebar-item-activo' : ''}`}
                onClick={() => navigate('/productos')}
              >
                {/* Ícono de monitor/pantalla */}
                <svg viewBox="0 0 24 24" className="sidebar-icono">
                  <path d="M20 3H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h3l-1 1v1h12v-1l-1-1h3c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 11H4V5h16v9z" />
                </svg>
                <span>Product</span>
              </li>

              {/* Opción: Usuarios */}
              <li
                className={`sidebar-item ${location.pathname.includes('usuario') ? 'sidebar-item-activo' : ''}`}
                onClick={() => navigate('/usuarios')}
              >
                {/* Ícono de persona/usuario */}
                <svg viewBox="0 0 24 24" className="sidebar-icono">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
                <span>Users</span>
              </li>

            </ul>
          </aside>
        )}

        {/* ===== CONTENIDO PRINCIPAL ===== */}
        {/* Outlet renderiza la página que le corresponde a la ruta activa */}
        <main className="layout-main">
          <Outlet />
        </main>

      </div>
    </div>
  )
}

export default MainLayout