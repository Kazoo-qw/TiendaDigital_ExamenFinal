import axios from 'axios'

// La misma URL base de la API de Platzi
const URL_API = 'https://api.escuelajs.co/api/v1'

// Función que trae todos los usuarios
export const obtenerUsuarios = async () => {
  const respuesta = await axios.get(`${URL_API}/users`)
  return respuesta.data
}