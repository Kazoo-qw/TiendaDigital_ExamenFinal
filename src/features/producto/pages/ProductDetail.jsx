import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { obtenerProductoPorId } from '../service/productoService'
import { limpiarImagen } from '../../../shared/utils'
import './ProductDetail.css'

function ProductDetail() {
  // Sacamos el id de la URL con useParams (viene de la ruta /producto/:id)
  const { id } = useParams()

  // Hook para volver a la lista al presionar "Volver"
  const navigate = useNavigate()

  // Estado para guardar los datos del producto
  const [producto, setProducto] = useState(null)
  const [cargando, setCargando] = useState(true)

  // Estado para saber qué miniatura está seleccionada (por índice)
  const [indiceImagen, setIndiceImagen] = useState(0)

  // Consumo de la API cuando se monta el componente
  useEffect(() => {
    obtenerProductoPorId(id)
      .then((data) => {
        setProducto(data)
        setCargando(false)
      })
      .catch((error) => {
        console.error('Error al cargar el detalle del producto', error)
        setCargando(false)
      })
  }, [id]) // Si cambia el id en la URL, volvemos a llamar la API

  if (cargando) {
    return <p className="pd-cargando">Cargando producto...</p>
  }

  if (!producto) {
    return <p className="pd-cargando">No se encontró el producto.</p>
  }

  // Limpiamos las URLs de las imágenes antes de usarlas
  const imagenes =
    producto.images && producto.images.length > 0
      ? producto.images.map((img) => limpiarImagen(img))
      : ['https://placehold.co/600x400']

  const handleComprar = () => {
    alert('Redirigiendo al proceso de pago...')
  }

  const handleAgregarCarrito = () => {
    alert(`"${producto.title}" fue agregado al carrito`)
  }

  return (
    <div>
      {/* Botón para regresar a la lista */}
      <button className="pd-btn-volver" onClick={() => navigate('/productos')}>
        ← Volver a productos
      </button>

      {/* Contenedor blanco del detalle (estilo Mercado Libre) */}
      <div className="pd-card">

        {/* ===== COLUMNA IZQUIERDA: GALERÍA DE IMÁGENES ===== */}
        <div className="pd-galeria">

          {/* Miniaturas apiladas verticalmente a la izquierda */}
          <div className="pd-miniaturas">
            {imagenes.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Vista ${i + 1}`}
                className={`pd-miniatura ${i === indiceImagen ? 'pd-miniatura-activa' : ''}`}
                onClick={() => setIndiceImagen(i)}
                onError={(e) => { e.target.src = 'https://placehold.co/600x400' }}
              />
            ))}
          </div>

          {/* Imagen principal ampliada */}
          <div className="pd-imagen-grande-wrapper">
            <img
              src={imagenes[indiceImagen]}
              alt={producto.title}
              className="pd-imagen-grande"
              onError={(e) => { e.target.src = 'https://placehold.co/600x400' }}
            />
          </div>
        </div>

        {/* ===== COLUMNA DERECHA: INFORMACIÓN DEL PRODUCTO ===== */}
        <div className="pd-info">

          {/* Etiqueta pequeña "Nuevo" */}
          <p className="pd-etiqueta-nuevo">Nuevo</p>

          {/* Título grande del producto */}
          <h1 className="pd-titulo">{producto.title}</h1>

          {/* Badge/píldora azul con el nombre de la categoría */}
          {producto.category && (
            <span className="pd-badge-categoria">{producto.category.name}</span>
          )}

          {/* Precio en tamaño grande */}
          <p className="pd-precio">${producto.price}</p>

          {/* Texto verde de envío gratis */}
          <p className="pd-envio-gratis">Envío gratis</p>

          <hr className="pd-separador" />

          {/* Sección de descripción */}
          <p className="pd-descripcion-titulo">Acerca de este producto</p>
          <p className="pd-descripcion-texto">{producto.description}</p>

          {/* Botón azul sólido */}
          <button className="pd-btn-comprar" onClick={handleComprar}>
            COMPRAR AHORA
          </button>

          {/* Botón blanco con borde azul */}
          <button className="pd-btn-carrito" onClick={handleAgregarCarrito}>
            AGREGAR AL CARRITO
          </button>

        </div>
      </div>
    </div>
  )
}

export default ProductDetail