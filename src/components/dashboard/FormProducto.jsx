import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { crearProducto } from '../../features/productos.slice'
import { fetchCategorias } from '../../features/categorias.slice'

const FormProducto = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { categorias } = useSelector(state => state.categorias)
  const { loading } = useSelector(state => state.productos)

  // Cargar categorías al montar el componente
  useEffect(() => {
    dispatch(fetchCategorias())
  }, [dispatch])
  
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
      e.target.value = '' // Limpiar el input
      return
    }

    // Validar tamaño (máx 2MB)
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('La imagen no puede superar los 2MB')
      e.target.value = '' // Limpiar el input
      return
    }

    setUploadingImage(true)
    setUploadError(null)

    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', 'productos_preset') // Configurar tu preset en Cloudinary
    formData.append('cloud_name', 'didqbhxbo')

    try {
      const res = await fetch(
        'https://api.cloudinary.com/v1_1/didqbhxbo/image/upload',
        {
          method: 'POST',
          body: formData,
        }
      )
      
      if (!res.ok) {
        throw new Error('Error en la respuesta del servidor')
      }
      
      const uploaded = await res.json()
      
      if (uploaded.secure_url) {
        setNuevo({ ...nuevo, imagen: uploaded.secure_url })
        setImagePreview(uploaded.secure_url)
        e.target.value = '' // Limpiar el input después de subir exitosamente
      } else {
        throw new Error('No se recibió URL de imagen')
      }
    } catch (err) {
      setUploadError('Error al subir la imagen. Verifica tu configuración de Cloudinary.')
      e.target.value = '' // Limpiar el input en caso de error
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
        
        {/* Sección de imagen opcional - Patrón Clima */}
        <div className="form-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <label style={{ 
            marginBottom: '8px', 
            fontWeight: 600, 
            color: '#273c75',
            fontSize: '0.95rem'
          }}>
            📸 {t('dashboard.imagenProducto')} (opcional)
          </label>
          
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleImageUpload}
            disabled={loading || uploadingImage}
            style={{
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #ddd',
              fontSize: '0.9rem',
              cursor: uploadingImage ? 'not-allowed' : 'pointer'
            }}
          />
          
          <p style={{ 
            fontSize: '0.8rem', 
            color: '#666', 
            marginTop: '5px',
            marginBottom: '10px' 
          }}>
            💡 Formatos: JPG, PNG, WEBP | Tamaño máx: 2MB
          </p>

          {uploadingImage && (
            <p style={{ 
              color: '#2196f3', 
              marginTop: 0,
              fontSize: '0.9rem', 
              fontWeight: 500 
            }}>
              ⏳ Subiendo imagen a Cloudinary...
            </p>
          )}

          {uploadError && (
            <p style={{ 
              color: '#e74c3c', 
              marginTop: 0,
              fontSize: '0.9rem', 
              fontWeight: 500 
            }}>
              ⚠️ {uploadError}
            </p>
          )}

          {/* Preview de la imagen */}
          {(imagePreview || nuevo.categoria) && (
            <div style={{ 
              marginTop: '10px',
              padding: '15px',
              background: '#f8f9fa',
              borderRadius: '8px',
              border: '1px solid #e0e0e0'
            }}>
              <p style={{ 
                margin: '0 0 10px 0', 
                fontWeight: 600, 
                color: '#273c75', 
                fontSize: '0.9rem' 
              }}>
                {imagePreview ? '✅ Imagen cargada' : '📦 Imagen por defecto'}
              </p>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '15px', 
                flexWrap: 'wrap' 
              }}>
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
