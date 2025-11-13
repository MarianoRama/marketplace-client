import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { editarProducto, eliminarProducto, fetchProductos } from '../../features/productos.slice'
import { getDefaultImage } from '../../utils/imageHelpers'

const ListaProductos = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { productos, loading, filtro } = useSelector(state => state.productos)
  const { categorias } = useSelector(state => state.categorias)

  // Cargar productos al montar el componente
  useEffect(() => {
    dispatch(fetchProductos(filtro || 'todos'))
  }, [dispatch, filtro])
  const [editando, setEditando] = useState(null)

  const iniciarEdicion = (producto) => {
    setEditando({
      _id: producto._id,
      nombre: producto.nombre,
      descripcion: producto.descripcion || '',
      precio: producto.precio,
      imagen: producto.imagen || '',
      categoria: producto.categoria?._id || producto.categoria
    })
  }

  const cancelarEdicion = () => {
    setEditando(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(editarProducto(editando))
    setEditando(null)
  }

  const handleEliminar = (id, nombre) => {
    dispatch(eliminarProducto(id, nombre))
  }

  return (
    <div className="productos-grid">
      {Array.isArray(productos) && productos.length > 0 ? (
        productos.map((p) => (
          <div key={p._id || p.id} className="producto-card">
            {editando && editando._id === p._id ? (
              <form onSubmit={handleSubmit} className="edit-form">
                <input
                  type="text"
                  value={editando.nombre}
                  onChange={(e) => setEditando({ ...editando, nombre: e.target.value })}
                  required
                  placeholder={t('dashboard.nombreProductoPlaceholder')}
                />
                <input
                  type="text"
                  value={editando.descripcion}
                  onChange={(e) => setEditando({ ...editando, descripcion: e.target.value })}
                  placeholder={t('dashboard.descripcionPlaceholder')}
                />
                <input
                  type="number"
                  value={editando.precio}
                  onChange={(e) => setEditando({ ...editando, precio: e.target.value })}
                  required
                  placeholder={t('dashboard.precioPlaceholder')}
                  min="0"
                  step="0.01"
                />
                <input
                  type="url"
                  value={editando.imagen}
                  onChange={(e) => setEditando({ ...editando, imagen: e.target.value })}
                  placeholder="URL de imagen (opcional)"
                />
                <select
                  value={editando.categoria}
                  onChange={(e) => setEditando({ ...editando, categoria: e.target.value })}
                  required
                >
                  <option value="">{t('dashboard.seleccionarCategoria')}</option>
                  {categorias.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.nombre}
                    </option>
                  ))}
                </select>
                <div className="edit-buttons">
                  <button type="submit" className="btn-save">💾 {t('buttons.guardar')}</button>
                  <button type="button" onClick={cancelarEdicion} className="btn-cancel">
                    ❌ {t('buttons.cancelar')}
                  </button>
                </div>
              </form>
            ) : (
              <>
                {(p.imagen || p.categoria) && (
                  <img 
                    src={p.imagen || getDefaultImage(p.categoria?._id || p.categoria, categorias)}
                    alt={p.nombre} 
                    className="producto-imagen"
                    onError={(e) => {
                      e.target.src = getDefaultImage(p.categoria?._id || p.categoria, categorias)
                    }}
                  />
                )}
                <div className="producto-content">
                  <h4>{p.nombre}</h4>
                  {p.descripcion && <p className="descripcion">{p.descripcion}</p>}
                  <p className="precio">${p.precio}</p>
                  {p.categoria && (
                    <span className="categoria-badge">
                      {p.categoria.nombre || p.categoria}
                    </span>
                  )}
                  <div className="card-actions">
                    <button 
                      onClick={() => iniciarEdicion(p)} 
                      className="btn-edit" 
                      disabled={loading}
                    >
                      ✏️ {t('buttons.editar')}
                    </button>
                    <button 
                      onClick={() => handleEliminar(p._id, p.nombre)} 
                      className="btn-delete" 
                      disabled={loading}
                    >
                      🗑️ {t('buttons.eliminar')}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        ))
      ) : (
        <p className="empty-message">{t('dashboard.noHayProductos')}</p>
      )}
    </div>
  )
}

export default ListaProductos
