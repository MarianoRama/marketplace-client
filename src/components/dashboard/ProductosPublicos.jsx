import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { fetchPublicos } from '../../features/productos.slice'
import { getDefaultImage } from '../../utils/imageHelpers'

const ProductosPublicos = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { publicos, loadingPublicos } = useSelector(state => state.productos)
  const { categorias } = useSelector(state => state.categorias)

  useEffect(() => {
    dispatch(fetchPublicos())
  }, [dispatch])

  const handleRefresh = () => {
    dispatch(fetchPublicos())
  }

  return (
    <section className="list-section">
      <h3>🌍 {t('dashboard.publicos')}</h3>
      <button onClick={handleRefresh} disabled={loadingPublicos}>
        {loadingPublicos ? t('dashboard.cargandoPublicos') : `🔄 ${t('dashboard.refrescarPublicos')}`}
      </button>
      
      {loadingPublicos ? (
        <p className="loading-text">{t('dashboard.cargandoPublicos')}</p>
      ) : (
        <div className="productos-grid">
          {Array.isArray(publicos) && publicos.length > 0 ? (
            publicos.map((p) => (
              <div key={p._id || p.id} className="producto-card publico">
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
