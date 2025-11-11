import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { crearProducto } from '../../features/productos.slice'

const FormProducto = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { categorias } = useSelector(state => state.categorias)
  const { loading } = useSelector(state => state.productos)
  
  const [nuevo, setNuevo] = useState({ 
    nombre: '', 
    descripcion: '', 
    precio: '', 
    imagen: '', 
    categoria: '' 
  })
  const [uploadingImage, setUploadingImage] = useState(false)
  const [imagePreview, setImagePreview] = useState(null)
  const [uploadError, setUploadError] = useState(null)

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validar tipo de archivo
    const validTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!validTypes.includes(file.type)) {
      setUploadError('Solo se permiten imágenes JPG, PNG o WEBP')
      return
    }

    // Validar tamaño (máx 2MB)
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('La imagen no puede superar los 2MB')
      return
    }

    setUploadingImage(true)
    setUploadError(null)

    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', 'XXXXXXXXXXXX') // Configurar tu preset
    formData.append('cloud_name', 'didqbhxbo')

    try {
      const res = await fetch(
        'https://api.cloudinary.com/v1_1/didqbhxbo/image/upload',
        {
          method: 'POST',
          body: formData,
        }
      )
      const uploaded = await res.json()
      
      if (uploaded.secure_url) {
        setNuevo({ ...nuevo, imagen: uploaded.secure_url })
        setImagePreview(uploaded.secure_url)
      } else {
        throw new Error('No se recibió URL de imagen')
      }
    } catch (err) {
      setUploadError('Error al subir la imagen. Verifica tu configuración de Cloudinary.')
    } finally {
      setUploadingImage(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(crearProducto(nuevo))
    // Resetear formulario
    setNuevo({ nombre: '', descripcion: '', precio: '', imagen: '', categoria: nuevo.categoria })
    setImagePreview(null)
    setUploadError(null)
  }

  const getDefaultImage = (categoriaId) => {
    const categoria = categorias.find(cat => cat._id === categoriaId)
    const categoriaNombre = categoria?.nombre?.toLowerCase() || ''
    
    // SVGs por defecto según categoría
    const defaultImages = {
      'electrónica': 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%234a5568" width="400" height="300"/%3E%3Ctext fill="%23fff" font-family="Arial" font-size="48" dy="50%25" dx="50%25" text-anchor="middle" alignment-baseline="middle"%3E📱%3C/text%3E%3C/svg%3E',
      'ropa': 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%236b46c1" width="400" height="300"/%3E%3Ctext fill="%23fff" font-family="Arial" font-size="48" dy="50%25" dx="50%25" text-anchor="middle" alignment-baseline="middle"%3E👕%3C/text%3E%3C/svg%3E',
      'alimentos': 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%2348bb78" width="400" height="300"/%3E%3Ctext fill="%23fff" font-family="Arial" font-size="48" dy="50%25" dx="50%25" text-anchor="middle" alignment-baseline="middle"%3E🍔%3C/text%3E%3C/svg%3E',
      'hogar': 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23ed8936" width="400" height="300"/%3E%3Ctext fill="%23fff" font-family="Arial" font-size="48" dy="50%25" dx="50%25" text-anchor="middle" alignment-baseline="middle"%3E🏠%3C/text%3E%3C/svg%3E',
      'deportes': 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%233182ce" width="400" height="300"/%3E%3Ctext fill="%23fff" font-family="Arial" font-size="48" dy="50%25" dx="50%25" text-anchor="middle" alignment-baseline="middle"%3E⚽%3C/text%3E%3C/svg%3E',
      'libros': 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23805ad5" width="400" height="300"/%3E%3Ctext fill="%23fff" font-family="Arial" font-size="48" dy="50%25" dx="50%25" text-anchor="middle" alignment-baseline="middle"%3E📚%3C/text%3E%3C/svg%3E',
      'juguetes': 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23f56565" width="400" height="300"/%3E%3Ctext fill="%23fff" font-family="Arial" font-size="48" dy="50%25" dx="50%25" text-anchor="middle" alignment-baseline="middle"%3E🧸%3C/text%3E%3C/svg%3E',
      'default': 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23718096" width="400" height="300"/%3E%3Ctext fill="%23fff" font-family="Arial" font-size="48" dy="50%25" dx="50%25" text-anchor="middle" alignment-baseline="middle"%3E📦%3C/text%3E%3C/svg%3E'
    }

    // Buscar coincidencia por nombre de categoría
    for (const [key, img] of Object.entries(defaultImages)) {
      if (categoriaNombre.includes(key)) {
        return img
      }
    }

    return defaultImages.default
  }

  return (
    <section className="create-section">
      <h3>✨ {t('dashboard.crearNuevo')}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <input 
            type="text"
            placeholder={t('dashboard.nombreProductoPlaceholder')}
            value={nuevo.nombre} 
            onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })} 
            required 
            disabled={loading || uploadingImage}
          />
          <input 
            type="text"
            placeholder={t('dashboard.descripcionPlaceholder')}
            value={nuevo.descripcion} 
            onChange={(e) => setNuevo({ ...nuevo, descripcion: e.target.value })} 
            disabled={loading || uploadingImage}
          />
        </div>
        <div className="form-row">
          <input 
            type="number"
            placeholder={t('dashboard.precioPlaceholder')}
            value={nuevo.precio} 
            onChange={(e) => setNuevo({ ...nuevo, precio: e.target.value })} 
            required
            disabled={loading || uploadingImage}
            min="0"
            step="0.01"
          />
          <select 
            value={nuevo.categoria} 
            onChange={(e) => setNuevo({ ...nuevo, categoria: e.target.value })}
            required
            disabled={loading || uploadingImage}
          >
            <option value="">{t('dashboard.seleccionarCategoria')}</option>
            {categorias.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.nombre}
              </option>
            ))}
          </select>
        </div>
        
        {/* Sección de imagen opcional */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '10px', 
            fontWeight: 600, 
            color: '#273c75',
            fontSize: '0.95rem'
          }}>
            📸 Imagen del producto (opcional)
          </label>
          
          <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            {/* Input de URL */}
            <div style={{ flex: '1', minWidth: '250px' }}>
              <input 
                type="url"
                placeholder="URL de imagen en Cloudinary (opcional)"
                value={nuevo.imagen} 
                onChange={(e) => {
                  setNuevo({ ...nuevo, imagen: e.target.value })
                  setImagePreview(e.target.value)
                  setUploadError(null)
                }}
                disabled={loading || uploadingImage}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '6px',
                  border: '1px solid #ddd',
                  fontSize: '0.9rem'
                }}
              />
              <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '5px', marginBottom: 0 }}>
                💡 Pega el link de Cloudinary o sube un archivo
              </p>
            </div>

            {/* Botón de subir archivo */}
            <div>
              <input
                type="file"
                id="imageUpload"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageUpload}
                disabled={loading || uploadingImage}
                style={{ display: 'none' }}
              />
              <label
                htmlFor="imageUpload"
                style={{
                  display: 'inline-block',
                  padding: '10px 20px',
                  background: uploadingImage ? '#95a5a6' : '#2196f3',
                  color: 'white',
                  borderRadius: '6px',
                  cursor: uploadingImage ? 'not-allowed' : 'pointer',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  textAlign: 'center',
                  whiteSpace: 'nowrap'
                }}
              >
                {uploadingImage ? '⏳ Subiendo...' : '📤 Subir'}
              </label>
            </div>
          </div>

          {uploadError && (
            <p style={{ color: '#e74c3c', marginTop: 10, fontSize: '0.9rem', fontWeight: 500 }}>
              ⚠️ {uploadError}
            </p>
          )}

          {/* Preview de la imagen o imagen por defecto */}
          {(imagePreview || nuevo.categoria) && (
            <div style={{ 
              marginTop: '15px',
              padding: '15px',
              background: '#f8f9fa',
              borderRadius: '8px',
              border: '1px solid #e0e0e0'
            }}>
              <p style={{ margin: '0 0 10px 0', fontWeight: 600, color: '#273c75', fontSize: '0.9rem' }}>
                {imagePreview ? '✅ Preview de imagen' : '📦 Imagen por defecto'}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                <img 
                  src={imagePreview || getDefaultImage(nuevo.categoria)}
                  alt="Preview"
                  style={{
                    width: '120px',
                    height: '120px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    border: imagePreview ? '2px solid #27ae60' : '2px solid #95a5a6'
                  }}
                  onError={(e) => {
                    e.target.src = getDefaultImage(nuevo.categoria)
                  }}
                />
                {imagePreview && (
                  <button
                    type="button"
                    onClick={() => {
                      setNuevo({ ...nuevo, imagen: '' })
                      setImagePreview(null)
                    }}
                    style={{
                      padding: '8px 16px',
                      background: '#e74c3c',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: 600
                    }}
                  >
                    🗑️ Quitar imagen
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        <button type="submit" disabled={loading || uploadingImage}>
          {loading ? t('dashboard.creando') : t('dashboard.crearProductoBtn')}
        </button>
      </form>
    </section>
  )
}

export default FormProducto
