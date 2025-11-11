import { useTranslation } from 'react-i18next'

const ProductosPublicos = ({ publicos, loading, onRefresh, getDefaultImage }) => {
  const { t } = useTranslation()

  return (
    <section className="list-section">
      <h3>🌍 {t('dashboard.publicos')}</h3>
      <button onClick={onRefresh} disabled={loading}>
        {loading ? t('dashboard.cargandoPublicos') : `🔄 ${t('dashboard.refrescarPublicos')}`}
      </button>
      
      {loading ? (
        <p className="loading-text">{t('dashboard.cargandoPublicos')}</p>
      ) : (
        <div className="productos-grid">
          {Array.isArray(publicos) && publicos.length > 0 ? (
            publicos.map((p) => (
              <div key={p._id || p.id} className="producto-card publico">
                {(p.imagen || p.categoria) && (
                  <img 
                    src={p.imagen || getDefaultImage(p.categoria?._id || p.categoria)}
                    alt={p.nombre} 
                    className="producto-imagen"
                    onError={(e) => {
                      e.target.src = getDefaultImage(p.categoria?._id || p.categoria)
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
                </div>
              </div>
            ))
          ) : (
            <p className="empty-message">{t('dashboard.noHayPublicos')}</p>
          )}
        </div>
      )}
    </section>
  )
}

export default ProductosPublicos
