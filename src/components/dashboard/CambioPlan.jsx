import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { fetchInformeUso, cambiarPlanAPremium } from '../../features/user.slice'

const CambioPlan = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { informe, loading } = useSelector(state => state.user)

  useEffect(() => {
    dispatch(fetchInformeUso())
  }, [dispatch])

  const isPremium = informe && informe.plan === 'premium'

  const handleClick = () => {
    dispatch(cambiarPlanAPremium())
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

export default CambioPlan
