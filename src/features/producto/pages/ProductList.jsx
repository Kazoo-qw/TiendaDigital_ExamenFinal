import { useState, useEffect } from 'react'
import { obtenerProductos } from '../service/productoService'
import ProductCard from '../components/ProductCard'
import './ProductList.css'

function ProductList() {
  // Aquí guardamos el arreglo de productos que trae la API
  const [productos, setProductos] = useState([])

  // Estado para mostrar un mensaje mientras cargamos los datos
  const [cargando, setCargando] = useState(true)

  // useEffect se ejecuta una sola vez al montar el componente
  useEffect(() => {
    // Consumo de la API con Axios a través del servicio
    obtenerProductos()
      .then((data) => {
        setProductos(data)
        setCargando(false)
      })
      .catch((error) => {
        console.error('Error al cargar los productos', error)
        setCargando(false)
      })
  }, []) // El [] vacío hace que solo se ejecute al cargar

  if (cargando) {
    return <p className="pl-cargando">Cargando productos...</p>
  }

  return (
    <div>
      {/* Título de la sección con tipografía de serifa */}
      <h1 className="pl-titulo">Products Available</h1>

      {/* Grilla de 3 columnas con una tarjeta por producto */}
      <div className="pl-grid">
        {productos.map((producto) => (
          <ProductCard key={producto.id} producto={producto} />
        ))}
      </div>
    </div>
  )
}

export default ProductList