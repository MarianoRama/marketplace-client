import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { fetchProductos } from '../../features/productos.slice'

const FiltrosProductos = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { filtro, loading, totalProductos } = useSelector(state => state.productos)

  const handleFiltrar = (nuevoFiltro) => {
    dispatch(fetchProductos(nuevoFiltro))
  }

  return (
    <div className="filtros-row">
      <div className="filtros-buttons">
        <button 
          disabled={loading} 
          onClick={() => handleFiltrar('todos')} 
          className={filtro === 'todos' ? 'active' : ''}
        >
          {t('dashboard.historico')}
        </button>
        <button 
          disabled={loading} 
          onClick={() => handleFiltrar('semana')} 
          className={filtro === 'semana' ? 'active' : ''}
        >
          {t('dashboard.ultimaSemana')}
        </button>
        <button 
          disabled={loading} 
          onClick={() => handleFiltrar('mes')} 
          className={filtro === 'mes' ? 'active' : ''}
        >
          {t('dashboard.ultimoMes')}
        </button>
      </div>

      <div className="productos-meta">
        {filtro && <span className="meta-badge">{t('dashboard.filtro', { filtro })}</span>}
        {totalProductos !== null && (
          <span className="meta-count">
            {t('dashboard.total', { total: totalProductos })}
          </span>
        )}
      </div>

      <button onClick={() => handleFiltrar(filtro || 'todos')} disabled={loading}>
        {loading ? t('dashboard.cargando') : `🔄 ${t('dashboard.refrescar')}`}
      </button>
    </div>
  )
}

export default FiltrosProductos
