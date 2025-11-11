import { useTranslation } from 'react-i18next'

const DashboardHeader = ({ informe, loading, onCambioPlan }) => {
  const { t } = useTranslation()
  const isPremium = informe && informe.plan === 'premium'

  const handleClick = () => {
    if (!window.confirm(t('confirm.cambioPlan'))) return
    onCambioPlan()
  }

  return (
    <div className="dashboard-header">
      <h2>{t('dashboard.title')}</h2>
      {!isPremium && (
        <button
          className="btn-change-plan"
          onClick={handleClick}
          disabled={loading}
        >
          {t('buttons.cambiarPremium')}
        </button>
      )}
    </div>
  )
}

export default DashboardHeader
