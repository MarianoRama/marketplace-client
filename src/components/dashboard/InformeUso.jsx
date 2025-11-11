import { useTranslation } from 'react-i18next'

const InformeUso = ({ informe, loading, onToggle }) => {
  const { t } = useTranslation()

  return (
    <div className="informe-uso-row">
      <button onClick={onToggle} disabled={loading}>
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
