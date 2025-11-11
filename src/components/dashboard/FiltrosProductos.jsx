import { useTranslation } from 'react-i18next'

const FiltrosProductos = ({ filtro, loading, onFiltrar, totalProductos }) => {
  const { t } = useTranslation()

  return (
    <div className="filtros-row">
      <div className="filtros-buttons">
        <button 
          disabled={loading} 
          onClick={() => onFiltrar('todos')} 
          className={filtro === 'todos' ? 'active' : ''}
        >
          {t('dashboard.historico')}
        </button>
        <button 
          disabled={loading} 
          onClick={() => onFiltrar('semana')} 
          className={filtro === 'semana' ? 'active' : ''}
        >
          {t('dashboard.ultimaSemana')}
        </button>
        <button 
          disabled={loading} 
          onClick={() => onFiltrar('mes')} 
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

      <button onClick={() => onFiltrar(filtro || 'todos')} disabled={loading}>
        {loading ? t('dashboard.cargando') : `🔄 ${t('dashboard.refrescar')}`}
      </button>
    </div>
  )
}

export default FiltrosProductos
