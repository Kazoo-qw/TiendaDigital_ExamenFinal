import { useState, useEffect } from 'react'
import { obtenerUsuarios } from '../service/usuarioService'
import UserCard from '../components/UserCard'
import './UserList.css'

function UserList() {
  // Estado donde guardamos los usuarios que trae la API
  const [usuarios, setUsuarios] = useState([])
  const [cargando, setCargando] = useState(true)

  // Llamamos a la API al montar el componente
  useEffect(() => {
    obtenerUsuarios()
      .then((data) => {
        setUsuarios(data)
        setCargando(false)
      })
      .catch((error) => {
        console.error('Error al cargar los usuarios', error)
        setCargando(false)
      })
  }, [])

  if (cargando) {
    return <p className="ul-cargando">Cargando usuarios...</p>
  }

  return (
    <div>
      {/* Título igual al de la pantalla de productos (serifa) */}
      <h1 className="ul-titulo">Users Available</h1>

      {/* Grilla de tarjetas de usuarios */}
      <div className="ul-grid">
        {usuarios.map((usuario) => (
          <UserCard key={usuario.id} usuario={usuario} />
        ))}
      </div>
    </div>
  )
}

export default UserList