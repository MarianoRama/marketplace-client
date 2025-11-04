import { useDispatch, useSelector } from 'react-redux'
import { Link, Outlet } from 'react-router'
import { useNavigate } from 'react-router'
import { desloguear } from '../features/user.slice'

const Contenedor = () => {
  const logueado = useSelector((state) => state.user.logged)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const cerrarSesion = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    dispatch(desloguear())
    navigate('/')
  }

  return (
    <>
      <header className="main-header">
        <div className="header-content">
          <Link to="/" className="app-logo">
            📦 <span>Obligatorio App</span>
          </Link>
          {logueado && (
            <button onClick={cerrarSesion} className="logout-btn" title="Cerrar sesión">
              <i className="fas fa-sign-out-alt"></i> Cerrar sesión
            </button>
          )}
        </div>
      </header>
      <Outlet />
    </>
  )
}

export default Contenedor
