import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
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
  // Filtros por fecha (solo: todos | semana | mes)
  const [filtro, setFiltro] = useState('todos') // 'todos' | 'semana' | 'mes'
  const [totalProductos, setTotalProductos] = useState(null)
  const [nuevo, setNuevo] = useState({ nombre: '', descripcion: '', precio: '', categoria: '' })
  const [editando, setEditando] = useState(null)
  const { t } = useTranslation()

  useEffect(() => {
    // Si no hay token, redirigir al login
    const token = localStorage.getItem('token')
    if (!token) {
      window.location.href = '/'
      return
    }

    // Cargar datos iniciales: histórico por defecto
    fetchProductos('todos')
    fetchPublicos()
    fetchCategorias()
    fetchInformeUso()
  }, [])

  // filtroParam: 'todos'|'semana'|'mes'
  const fetchProductos = async (filtroParam = 'todos') => {
    setLoading(true)
    // guardar estado
    setFiltro(filtroParam)

  const params = { fecha: filtroParam }

    const result = await productosService.listar(params)
    setLoading(false)

    if (result.success) {
      setProductos(result.data || [])
      if (result.meta) {
        setTotalProductos(typeof result.meta.total === 'number' ? result.meta.total : (Array.isArray(result.data) ? result.data.length : 0))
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

  const handleCambioPlan = async () => {
    setMsg(null)
    try {
      setLoading(true)
      console.log('Intentando cambio de plan -> POST /v1/usuarios/cambio-plan')
      const result = await usuariosService.cambioPlan()
      setLoading(false)
      console.log('Resultado cambioPlan:', result)
      if (result.success) {
          setMsg({ type: 'success', text: t('messages.planActualizado') })
        // refrescar informe para mostrar nuevo plan/valores
        await fetchInformeUso()
      } else {
        const errorMsg = typeof result.error === 'string' ? result.error : (result.error && (result.error.message || result.error)) || 'Error al cambiar plan'
        setMsg({ type: 'error', text: `${errorMsg}${result.status ? ' (Status: ' + result.status + ')' : ''}` })
        console.error('Error cambioPlan raw:', result.raw || result.error)
      }
    } catch (err) {
      setLoading(false)
      console.error('Exception cambioPlan:', err)
      setMsg({ type: 'error', text: err.message || 'Error al cambiar plan' })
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
  setMsg({ type: 'success', text: t('messages.productoCreado') })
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
  setMsg({ type: 'success', text: t('messages.productoActualizado') })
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
  setMsg({ type: 'success', text: t('messages.productoEliminado') })
      fetchProductos()
    } else {
      setMsg({ type: 'error', text: result.error || 'Error al eliminar producto' })
    }
  }

  return (
    <div className="container dashboard-container">
      <div className="dashboard-header">
        <h2>{t('dashboard.title')}</h2>
        {/* Mostrar el botón de cambio sólo si el usuario NO es premium */}
        {!(informe && informe.plan === 'premium') && (
          <button
            className="btn-change-plan"
            onClick={() => {
              if (!window.confirm(t('confirm.cambioPlan'))) return
              handleCambioPlan()
            }}
            disabled={loading}
          >
            {t('buttons.cambiarPremium')}
          </button>
        )}
      </div>
      {msg && <div className={msg.type === 'error' ? 'error' : 'success'}>{msg.text}</div>}

      <section className="create-section">
        <h3>✨ {t('dashboard.crearNuevo')}</h3>
        <form onSubmit={crear}>
          <div className="form-row">
            <input 
              type="text"
              placeholder={t('dashboard.nombreProductoPlaceholder')}
              value={nuevo.nombre} 
              onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })} 
              required 
              disabled={loading}
            />
            <input 
              type="text"
              placeholder={t('dashboard.descripcionPlaceholder')}
              value={nuevo.descripcion} 
              onChange={(e) => setNuevo({ ...nuevo, descripcion: e.target.value })} 
              disabled={loading}
            />
          </div>
          <div className="form-row">
            <input 
              type="number"
              placeholder={t('dashboard.precioPlaceholder')}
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
              <option value="">{t('dashboard.seleccionarCategoria')}</option>
              {categorias.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" disabled={loading}>
            {loading ? t('dashboard.creando') : t('dashboard.crearProductoBtn')}
          </button>
        </form>
      </section>

      <section className="list-section">
  <h3>📦 {t('dashboard.misProductos')}</h3>

        <div className="filtros-row">
          <div className="filtros-buttons">
            <button disabled={loading} onClick={() => fetchProductos('todos')} className={filtro === 'todos' ? 'active' : ''}>{t('dashboard.historico')}</button>
            <button disabled={loading} onClick={() => fetchProductos('semana')} className={filtro === 'semana' ? 'active' : ''}>{t('dashboard.ultimaSemana')}</button>
            <button disabled={loading} onClick={() => fetchProductos('mes')} className={filtro === 'mes' ? 'active' : ''}>{t('dashboard.ultimoMes')}</button>
          </div>

          <div className="productos-meta">
            {filtro && <span className="meta-badge">{t('dashboard.filtro', { filtro })}</span>}
            {totalProductos !== null && <span className="meta-count"> {t('dashboard.total', { total: totalProductos })}</span>}
          </div>

          <button onClick={() => fetchProductos(filtro || 'todos')} disabled={loading}>
            {loading ? t('dashboard.cargando') : `🔄 ${t('dashboard.refrescar')}`}
          </button>
        </div>
        <div className="informe-uso-row">
          <button onClick={() => (informe ? setInforme(null) : fetchInformeUso())} disabled={loading}>{informe ? t('buttons.ocultarInforme') : t('buttons.verInforme')}</button>
          {informe && (
            <div className="informe-card">
              <p><strong>{t('dashboard.usuario')}:</strong> {informe.usuario}</p>
              <p><strong>{t('dashboard.plan')}:</strong> {informe.plan}</p>
              <p><strong>{t('dashboard.cantidadProductos')}:</strong> {informe.cantidadProductos}</p>
              {informe.limiteProductos !== undefined && (
                <>
                  <p><strong>{t('dashboard.limiteProductos')}:</strong> {informe.limiteProductos}</p>
                  <p><strong>{t('dashboard.productosRestantes')}:</strong> {informe.productosRestantes}</p>
                  <p><strong>{t('dashboard.uso')}:</strong> {informe.porcentajeUso}</p>
                </>
              )}
              {informe.mensaje && <p>{informe.mensaje}</p>}
            </div>
          )}

          </div>

        {loading ? (
          <p className="loading-text">{t('dashboard.cargandoProductos')}</p>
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
                        <button type="button" onClick={cancelarEdicion} className="btn-cancel">❌ {t('buttons.cancelar')}</button>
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
                          ✏️ {t('buttons.editar')}
                        </button>
                        <button onClick={() => eliminar(p._id, p.nombre)} className="btn-delete" disabled={loading}>
                          🗑️ {t('buttons.eliminar')}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            ) : (
              <p className="empty-message">{t('dashboard.noHayProductos')}</p>
            )}
          </div>
        )}
      </section>

      {/* Sección de Gráficas */}
      {!loading && productos.length > 0 && (
        <section className="graficas-section">
          <h2>
            <span>📈</span>
            {t('dashboard.graficasTitle')}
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
        <h3>🌍 {t('dashboard.publicos')}</h3>
        <button onClick={fetchPublicos} disabled={loadingPublicos}>
          {loadingPublicos ? t('dashboard.cargandoPublicos') : `🔄 ${t('dashboard.refrescarPublicos')}`}
        </button>
        {loadingPublicos ? (
          <p className="loading-text">{t('dashboard.cargandoPublicos')}</p>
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
