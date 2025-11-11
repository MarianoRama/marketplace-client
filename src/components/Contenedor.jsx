import { useDispatch, useSelector } from 'react-redux'
import { Link, Outlet } from 'react-router'
import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { desloguear } from '../features/user.slice'

const Contenedor = () => {
  const logueado = useSelector((state) => state.user.logged)

  const { t, i18n } = useTranslation();

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const cerrarSesion = () => {
    dispatch(desloguear()) // Esto ya limpia localStorage (ver user.slice.js)
    navigate('/')
  }

      const cambiarIdioma = e => {
        const idioma = e.target.value;
        i18n.changeLanguage(idioma);
    }

  return (
    <>
      <header className="main-header">
        <div className="header-content">
          <Link to="/" className="app-logo">
            📦 <span>{t ? t('nombre') : 'Obligatorio App'}</span>
          </Link>
          <div className="header-actions">
            <select value={i18n.language} onChange={cambiarIdioma}>
              <option value="es">ES</option>
              <option value="en">EN</option>
            </select>
            {logueado && (
              <button onClick={cerrarSesion} className="logout-btn" title="Cerrar sesión">
                <i className="fas fa-sign-out-alt"></i> Cerrar sesión
              </button>
            )}
          </div>
        </div>
      </header>
      <Outlet />
    </>
  )
}

export default Contenedor
