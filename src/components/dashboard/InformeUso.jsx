import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { toggleInforme } from '../../features/user.slice'

const InformeUso = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { informe, loading } = useSelector(state => state.user)

  const handleToggle = () => {
    dispatch(toggleInforme())
  }

  return (
    <div className="informe-uso-row">
      <button onClick={handleToggle} disabled={loading}>
        {informe ? t('buttons.ocultarInforme') : t('buttons.verInforme')}
      </button>
      
      {informe && (
        <div className="informe-card">
          <p>
            <strong>{t('dashboard.usuario')}:</strong> {informe.usuario}
          </p>
          <p>
            <strong>{t('dashboard.plan')}:</strong> {informe.plan}
          </p>
          <p>
            <strong>{t('dashboard.cantidadProductos')}:</strong> {informe.cantidadProductos}
          </p>
          
          {informe.limiteProductos !== undefined && (
            <>
              <p>
                <strong>{t('dashboard.limiteProductos')}:</strong> {informe.limiteProductos}
              </p>
              <p>
                <strong>{t('dashboard.productosRestantes')}:</strong> {informe.productosRestantes}
              </p>
              <p>
                <strong>{t('dashboard.uso')}:</strong> {informe.porcentajeUso}
              </p>
            </>
          )}
          
          {informe.mensaje && <p>{informe.mensaje}</p>}
        </div>
      )}
    </div>
  )
}

export default InformeUso
