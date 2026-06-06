/**
 * La API de Platzi a veces devuelve las imágenes con un formato raro.
 * Por ejemplo manda ["https://url.com"] en lugar de solo la URL.
 * Esta función limpia eso para que las imágenes carguen bien.
 */
export const limpiarImagen = (urlRaw) => {
  if (!urlRaw) return 'https://placehold.co/600x400'

  // Quitamos corchetes y comillas que a veces trae la API
  const url = String(urlRaw).replace(/[\[\]"]/g, '').trim()

  // Si lo que queda no parece una URL, usamos un placeholder
  if (!url.startsWith('http')) {
    return 'https://placehold.co/600x400'
  }

  return url
}