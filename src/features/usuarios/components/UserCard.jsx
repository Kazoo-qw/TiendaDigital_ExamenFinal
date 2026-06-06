import { useState } from 'react'
import './UserCard.css'

function UserCard({ usuario }) {
  // Estado para saber si la foto del avatar falló al cargar
  const [avatarFallo, setAvatarFallo] = useState(false)

  // Tomamos la primera letra del nombre como avatar alternativo
  const inicial = usuario.name ? usuario.name.charAt(0).toUpperCase() : '?'

  return (
    <div className="user-card">

      {/* Avatar circular a la izquierda */}
      <div className="uc-avatar">
        {usuario.avatar && !avatarFallo ? (
          <img
            src={usuario.avatar}
            alt={usuario.name}
            className="uc-avatar-img"
            onError={() => setAvatarFallo(true)}
          />
        ) : (
          // Si no hay foto o falló, mostramos la inicial del nombre
          <span className="uc-avatar-inicial">{inicial}</span>
        )}
      </div>

      {/* Nombre y correo a la derecha */}
      <div className="uc-info">
        <p className="uc-nombre">{usuario.name}</p>
        <p className="uc-email">{usuario.email}</p>
      </div>

    </div>
  )
}

export default UserCard