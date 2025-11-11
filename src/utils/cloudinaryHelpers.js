// Helper para optimizar URLs de Cloudinary
export const optimizeCloudinaryImage = (url, options = {}) => {
  if (!url || !url.includes('cloudinary.com')) {
    return url // No es una URL de Cloudinary, retornar original
  }

  const {
    width = 800,        // Ancho máximo
    quality = 'auto',   // Calidad automática
    format = 'auto',    // Formato automático (WebP si soportado)
    crop = 'scale'      // Tipo de recorte
  } = options

  // Construir transformaciones
  const transformations = `c_${crop},w_${width}/f_${format}/q_${quality}`
  
  // Insertar transformaciones después de /upload/
  return url.replace('/upload/', `/upload/${transformations}/`)
}

// Función para thumbnail
export const getCloudinaryThumbnail = (url, size = 150) => {
  return optimizeCloudinaryImage(url, {
    width: size,
    quality: 'auto',
    format: 'auto',
    crop: 'fill'
  })
}

// Función para preview en formulario
export const getCloudinaryPreview = (url) => {
  return optimizeCloudinaryImage(url, {
    width: 300,
    quality: 'auto',
    format: 'auto'
  })
}
