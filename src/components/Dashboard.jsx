import { useEffect, useState } from 'react'
import { productosService, categoriasService } from '../api'

const Dashboard = () => {
  const [productos, setProductos] = useState([])
  const [publicos, setPublicos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [msg, setMsg] = useState(null)
  const [loading, setLoading] = useState(false)
  const [nuevo, setNuevo] = useState({ nombre: '', descripcion: '', precio: '', categoria: '' })
  const [editando, setEditando] = useState(null)

  useEffect(() => {
    // Cargar datos iniciales
    fetchProductos()
    fetchPublicos()
    fetchCategorias()
  }, [])

  const fetchProductos = async () => {
    setLoading(true)
    const result = await productosService.listar()
    setLoading(false)
    if (result.success) {
      setProductos(result.data || [])
    } else {
      setMsg({ type: 'error', text: result.error || 'Error al listar productos' })
    }
  }

  const fetchPublicos = async () => {
    const result = await productosService.listarPublicos()
    if (result.success) setPublicos(result.data || [])
  }

  const fetchCategorias = async () => {
    const result = await categoriasService.listar()
    if (result.success) {
      setCategorias(result.data || [])
      // Seleccionar primera categoría por defecto si existe
      if (result.data && result.data.length > 0) {
        setNuevo(prev => ({ ...prev, categoria: result.data[0]._id }))
      }
    }
  }

  const crear = async (e) => {
    e.preventDefault()
    setMsg(null)
    
    if (!nuevo.categoria) {
      setMsg({ type: 'error', text: 'Debes seleccionar una categoría' })
      return
    }

    setLoading(true)
    const result = await productosService.crear(nuevo)
    setLoading(false)
    
    if (result.success) {
      setMsg({ type: 'success', text: 'Producto creado exitosamente' })
      fetchProductos()
      // Resetear form manteniendo categoría seleccionada
      setNuevo({ nombre: '', descripcion: '', precio: '', categoria: nuevo.categoria })
    } else {
      setMsg({ type: 'error', text: result.error || 'Error al crear producto' })
    }
  }

  const iniciarEdicion = (producto) => {
    setEditando({
      _id: producto._id,
      nombre: producto.nombre,
      descripcion: producto.descripcion || '',
      precio: producto.precio,
      categoria: producto.categoria?._id || producto.categoria
    })
    setMsg(null)
  }

  const cancelarEdicion = () => {
    setEditando(null)
    setMsg(null)
  }

  const guardarEdicion = async (e) => {
    e.preventDefault()
    setMsg(null)
    
    if (!editando.categoria) {
      setMsg({ type: 'error', text: 'Debes seleccionar una categoría' })
      return
    }

    setLoading(true)
    const { _id, ...datos } = editando
    const result = await productosService.modificar(_id, datos)
    setLoading(false)
    
    if (result.success) {
      setMsg({ type: 'success', text: 'Producto actualizado exitosamente' })
      fetchProductos()
      setEditando(null)
    } else {
      setMsg({ type: 'error', text: result.error || 'Error al actualizar producto' })
    }
  }

  const eliminar = async (id, nombre) => {
    if (!window.confirm(`¿Estás seguro de eliminar "${nombre}"?`)) {
      return
    }

    setMsg(null)
    setLoading(true)
    const result = await productosService.eliminar(id)
    setLoading(false)
    
    if (result.success) {
      setMsg({ type: 'success', text: 'Producto eliminado exitosamente' })
      fetchProductos()
    } else {
      setMsg({ type: 'error', text: result.error || 'Error al eliminar producto' })
    }
  }

  return (
    <div className="container dashboard-container">
      <h2>Dashboard de Productos</h2>
      {msg && <div className={msg.type === 'error' ? 'error' : 'success'}>{msg.text}</div>}

      <section className="create-section">
        <h3>✨ Crear Nuevo Producto</h3>
        <form onSubmit={crear}>
          <div className="form-row">
            <input 
              type="text"
              placeholder="Nombre del producto" 
              value={nuevo.nombre} 
              onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })} 
              required 
              disabled={loading}
            />
            <input 
              type="text"
              placeholder="Descripción" 
              value={nuevo.descripcion} 
              onChange={(e) => setNuevo({ ...nuevo, descripcion: e.target.value })} 
              disabled={loading}
            />
          </div>
          <div className="form-row">
            <input 
              type="number"
              placeholder="Precio" 
              value={nuevo.precio} 
              onChange={(e) => setNuevo({ ...nuevo, precio: e.target.value })} 
              required
              disabled={loading}
              min="0"
              step="0.01"
            />
            <select 
              value={nuevo.categoria} 
              onChange={(e) => setNuevo({ ...nuevo, categoria: e.target.value })}
              required
              disabled={loading}
            >
              <option value="">Seleccionar categoría</option>
              {categorias.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Creando...' : 'Crear Producto'}
          </button>
        </form>
      </section>

      <section className="list-section">
        <h3>📦 Mis Productos</h3>
        <button onClick={fetchProductos} disabled={loading}>
          {loading ? 'Cargando...' : '🔄 Refrescar'}
        </button>
        {loading ? (
          <p className="loading-text">Cargando productos...</p>
        ) : (
          <div className="productos-grid">
            {Array.isArray(productos) && productos.length > 0 ? (
              productos.map((p) => (
                <div key={p._id || p.id} className="producto-card">
                  {editando && editando._id === p._id ? (
                    <form onSubmit={guardarEdicion} className="edit-form">
                      <input
                        type="text"
                        value={editando.nombre}
                        onChange={(e) => setEditando({ ...editando, nombre: e.target.value })}
                        required
                        placeholder="Nombre"
                      />
                      <input
                        type="text"
                        value={editando.descripcion}
                        onChange={(e) => setEditando({ ...editando, descripcion: e.target.value })}
                        placeholder="Descripción"
                      />
                      <input
                        type="number"
                        value={editando.precio}
                        onChange={(e) => setEditando({ ...editando, precio: e.target.value })}
                        required
                        placeholder="Precio"
                        min="0"
                        step="0.01"
                      />
                      <select
                        value={editando.categoria}
                        onChange={(e) => setEditando({ ...editando, categoria: e.target.value })}
                        required
                      >
                        <option value="">Seleccionar categoría</option>
                        {categorias.map((cat) => (
                          <option key={cat._id} value={cat._id}>
                            {cat.nombre}
                          </option>
                        ))}
                      </select>
                      <div className="edit-buttons">
                        <button type="submit" className="btn-save">💾 Guardar</button>
                        <button type="button" onClick={cancelarEdicion} className="btn-cancel">❌ Cancelar</button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <h4>{p.nombre}</h4>
                      {p.descripcion && <p className="descripcion">{p.descripcion}</p>}
                      <p className="precio">${p.precio}</p>
                      {p.categoria && <span className="categoria-badge">{p.categoria.nombre || p.categoria}</span>}
                      <div className="card-actions">
                        <button onClick={() => iniciarEdicion(p)} className="btn-edit" disabled={loading}>
                          ✏️ Editar
                        </button>
                        <button onClick={() => eliminar(p._id, p.nombre)} className="btn-delete" disabled={loading}>
                          🗑️ Eliminar
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            ) : (
              <p className="empty-message">No hay productos. ¡Crea tu primer producto!</p>
            )}
          </div>
        )}
      </section>

      <section className="list-section">
        <h3>🌍 Productos Públicos</h3>
        <button onClick={fetchPublicos}>🔄 Refrescar públicos</button>
        <div className="productos-grid">
          {Array.isArray(publicos) && publicos.length > 0 ? (
            publicos.map((p) => (
              <div key={p._id || p.id} className="producto-card publico">
                <h4>{p.nombre}</h4>
                {p.descripcion && <p className="descripcion">{p.descripcion}</p>}
                <p className="precio">${p.precio}</p>
                {p.categoria && <span className="categoria-badge">{p.categoria.nombre || p.categoria}</span>}
              </div>
            ))
          ) : (
            <p className="empty-message">No hay productos públicos disponibles</p>
          )}
        </div>
      </section>
    </div>
  )
}

export default Dashboard
