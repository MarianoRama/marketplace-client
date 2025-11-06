import { useEffect, useState } from 'react'
import { productosService, categoriasService, usuariosService } from '../api'
import GraficaProductosCategoria from './GraficaProductosCategoria'
import GraficaProductosPrecio from './GraficaProductosPrecio'

const Dashboard = () => {
  const [productos, setProductos] = useState([])
  const [publicos, setPublicos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [msg, setMsg] = useState(null)
  const [informe, setInforme] = useState(null)
  const [loading, setLoading] = useState(false)
  const [loadingPublicos, setLoadingPublicos] = useState(false)
  // Filtros por fecha
  const [filtro, setFiltro] = useState('todos') // 'todos' | 'semana' | 'mes' | 'rango'
  const [desde, setDesde] = useState('') // yyyy-mm-dd
  const [hasta, setHasta] = useState('') // yyyy-mm-dd
  const [totalProductos, setTotalProductos] = useState(null)
  const [nuevo, setNuevo] = useState({ nombre: '', descripcion: '', precio: '', categoria: '' })
  const [editando, setEditando] = useState(null)

  useEffect(() => {
    // Cargar datos iniciales: histórico por defecto
    fetchProductos('todos')
    fetchPublicos()
    fetchCategorias()
  }, [])

  // filtroParam: 'todos'|'semana'|'mes'|'rango'
  // opcionalmente pasar desde/hasta como yyyy-mm-dd
  const fetchProductos = async (filtroParam = 'todos', desdeParam = '', hastaParam = '') => {
    setLoading(true)
    // guardar estado
    setFiltro(filtroParam)
    if (desdeParam) setDesde(desdeParam)
    if (hastaParam) setHasta(hastaParam)

    // Construir params para el servicio
    const params = { filtro: filtroParam }
    if (filtroParam === 'rango') {
      if (desdeParam) params.desde = desdeParam
      if (hastaParam) params.hasta = hastaParam
    }

    const result = await productosService.listar(params)
    setLoading(false)

    if (result.success) {
      setProductos(result.data || [])
      if (result.meta) {
        setTotalProductos(typeof result.meta.total === 'number' ? result.meta.total : (Array.isArray(result.data) ? result.data.length : 0))
        // llenar desde/hasta desde meta si vienen
        if (result.meta.desde) setDesde(result.meta.desde)
        if (result.meta.hasta) setHasta(result.meta.hasta)
      } else {
        setTotalProductos(Array.isArray(result.data) ? result.data.length : 0)
      }
    } else {
      const errorMsg = typeof result.error === 'string' ? result.error : 'Error al listar productos'
      setMsg({ type: 'error', text: errorMsg })
    }
  }

  const fetchPublicos = async () => {
    setLoadingPublicos(true)
    const result = await productosService.listarPublicos()
    setLoadingPublicos(false)
    
    if (result.success) {
      // El backend puede devolver directamente un array o un objeto que contiene el array
      console.log('Productos públicos recibidos:', result.data)
      let productosPublicos = []
      
      if (Array.isArray(result.data)) {
        productosPublicos = result.data
      } else if (result.data && Array.isArray(result.data.productos)) {
        productosPublicos = result.data.productos
      } else if (result.data && Array.isArray(result.data.data)) {
        productosPublicos = result.data.data
      } else if (result.data && Array.isArray(result.data.results)) {
        productosPublicos = result.data.results
      } else {
        console.warn('Formato de respuesta inesperado:', result.data)
      }

      setPublicos(productosPublicos)
    } else {
      console.error('Error al cargar productos públicos:', result.error)
      
      // Normalizar el error a string para evitar pasar objetos a JSX (previene React error #31)
      let errorText = 'Error al listar productos públicos'
      
      if (typeof result.error === 'string') {
        errorText = result.error
      } else if (result.error && typeof result.error === 'object') {
        errorText = result.error.message || result.error.error || JSON.stringify(result.error)
      }
      
      // Agregar info del status si está disponible
      if (result.status) {
        errorText += ` (Status: ${result.status})`
      }
      
      setMsg({ type: 'error', text: errorText })
    }
  }

  const fetchInformeUso = async () => {
    setMsg(null)
    setInforme(null)
    const result = await usuariosService.obtenerInformeUso()
    if (result.success) {
      setInforme(result.data)
    } else {
      const errorMsg = typeof result.error === 'string' ? result.error : (result.error && result.error.message) || 'Error al obtener informe de uso'
      setMsg({ type: 'error', text: errorMsg })
    }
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

        <div className="filtros-row">
          <div className="filtros-buttons">
            <button disabled={loading} onClick={() => fetchProductos('todos')} className={filtro === 'todos' ? 'active' : ''}>Histórico</button>
            <button disabled={loading} onClick={() => fetchProductos('semana')} className={filtro === 'semana' ? 'active' : ''}>Última semana</button>
            <button disabled={loading} onClick={() => fetchProductos('mes')} className={filtro === 'mes' ? 'active' : ''}>Último mes</button>
            <button disabled={loading} onClick={() => fetchProductos('rango', desde, hasta)} className={filtro === 'rango' ? 'active' : ''}>Rango</button>
          </div>

          <div className="filtros-dates">
            <label>
              Desde:
              <input type="date" value={desde} onChange={(e) => setDesde(e.target.value)} />
            </label>
            <label>
              Hasta:
              <input type="date" value={hasta} onChange={(e) => setHasta(e.target.value)} />
            </label>
            <button disabled={loading} onClick={() => fetchProductos('rango', desde, hasta)}>Aplicar rango</button>
          </div>

          <div className="productos-meta">
            {filtro && <span className="meta-badge">Filtro: {filtro}</span>}
            {totalProductos !== null && <span className="meta-count"> Total: {totalProductos}</span>}
          </div>

          <button onClick={() => fetchProductos(filtro || 'todos', desde, hasta)} disabled={loading}>
            {loading ? 'Cargando...' : '🔄 Refrescar'}
          </button>
        </div>
        <div className="informe-uso-row">
          <button onClick={fetchInformeUso} disabled={loading}>Ver informe de uso</button>
          {informe && (
            <div className="informe-card">
              <p><strong>Usuario:</strong> {informe.usuario}</p>
              <p><strong>Plan:</strong> {informe.plan}</p>
              <p><strong>Cantidad de productos:</strong> {informe.cantidadProductos}</p>
              {informe.limiteProductos !== undefined && (
                <>
                  <p><strong>Límite:</strong> {informe.limiteProductos}</p>
                  <p><strong>Productos restantes:</strong> {informe.productosRestantes}</p>
                  <p><strong>Uso:</strong> {informe.porcentajeUso}</p>
                </>
              )}
              {informe.mensaje && <p>{informe.mensaje}</p>}
            </div>
          )}

          </div>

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

      {/* Sección de Gráficas */}
      {!loading && productos.length > 0 && (
        <section className="graficas-section">
          <h2>
            <span>📈</span>
            Estadísticas y Análisis
          </h2>
          <div className="graficas-container">
            <GraficaProductosCategoria 
              productos={productos} 
              categorias={categorias} 
            />
            <GraficaProductosPrecio 
              productos={productos} 
            />
          </div>
        </section>
      )}

      <section className="list-section">
        <h3>🌍 Productos Públicos</h3>
        <button onClick={fetchPublicos} disabled={loadingPublicos}>
          {loadingPublicos ? 'Cargando...' : '🔄 Refrescar públicos'}
        </button>
        {loadingPublicos ? (
          <p className="loading-text">Cargando productos públicos...</p>
        ) : (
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
              <p className="empty-message">
                No hay productos públicos disponibles.
                <br />
                <small>Verifica la consola del navegador para más detalles.</small>
              </p>
            )}
          </div>
        )}
      </section>
    </div>
  )
}

export default Dashboard
