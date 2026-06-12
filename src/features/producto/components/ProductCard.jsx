import { useNavigate } from 'react-router-dom'
import { limpiarImagen } from '../../../shared/utils'
import './ProductCard.css'

function ProductCard({ producto }) {
  console.log('Producto completo:', producto)
  // Hook para redireccionar a la página de detalle al hacer clic
  const navigate = useNavigate()

  const handleVerDetalle = () => {
    navigate(`/producto/${producto.id}`)
  }

  // Tomamos la primera imagen del arreglo que trae la API
  const imagenUrl =
    producto.images && producto.images.length > 0
      ? limpiarImagen(producto.images[0])
      : 'https://placehold.co/600x400'

  return (
    <div className="product-card" onClick={handleVerDetalle}>

      {/* Imagen en la parte superior de la tarjeta */}
      <div className="pc-img-wrapper">
        <img
          src={imagenUrl}
          alt={producto.title}
          className="pc-img"
          onError={(e) => {
            e.target.src = 'https://placehold.co/600x400'
          }}
        />
      </div>

      {/* Zona de texto de la tarjeta */}
      <div className="pc-contenido">
        {/* Título subrayado azul, como se ve en la imagen */}
        <h3 className="pc-titulo">{producto.title}</h3>

        {/* Descripción corta en gris */}
        <p className="pc-descripcion">
        {producto.description && producto.description.trim() !== ''
          ? producto.description
          : 'Sin descripción disponible.'}
        </p>

        {/* Precio en negrita alineado a la derecha */}
        <p className="pc-precio">${producto.price}</p>
      </div>

    </div>
  )
}

export default ProductCard