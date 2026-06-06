import axios from 'axios'

// Dirección base de la API de Platzi que vamos a consumir
const URL_API = 'https://api.escuelajs.co/api/v1'

// Función que trae todos los productos
export const obtenerProductos = async () => {
  const respuesta = await axios.get(`${URL_API}/products`)
  return respuesta.data
}

// Función que trae un solo producto según su ID
export const obtenerProductoPorId = async (id) => {
  const respuesta = await axios.get(`${URL_API}/products/${id}`)
  return respuesta.data
}