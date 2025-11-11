import { useRef, useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router'
import { authService } from '../api'
import { loguear } from '../features/user.slice'
import { limpiarProductos } from '../features/productos.slice'
import { loginSchema, validateAuth } from '../validators/auth.validators'
import { useTranslation } from 'react-i18next'
import { toast } from 'react-toastify'

const Login = () => {
  const usernameRef = useRef(null)
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isAuth = useSelector((state) => state.user.logged)
  const { t } = useTranslation()

  // Si ya está logueado, redirigir al dashboard
  useEffect(() => {
    if (isAuth) {
      navigate('/dashboard', { replace: true })
    } else {
      // Si no está logueado, limpiar cualquier token viejo que pueda causar errores
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      dispatch(limpiarProductos()) // Limpiar estado de productos
    }
  }, [isAuth, navigate, dispatch])

  const ingresar = async (e) => {
    e.preventDefault()
    setFieldErrors({})
    
    const usuario = usernameRef.current.value
    const datosLogin = { username: usuario, password }
    
    // Validar con Joi antes de enviar
    const validation = validateAuth(loginSchema, datosLogin)
    
    if (!validation.valid) {
      setFieldErrors(validation.errors)
      toast.error(t('login.porFavorCorrige'))
      return
    }
    
    const result = await authService.login(datosLogin)
    if (result.success && result.data.token) {
      localStorage.setItem('token', result.data.token)
      localStorage.setItem('user', usuario)
      dispatch(loguear())
      toast.success(t('login.loginExitoso'))
      navigate('/dashboard')
    } else {
      // Mostrar mensaje de error del servidor o mensaje genérico
      const errorMsg = result.error || t('login.errorLogin')
      toast.error(errorMsg)
    }
  }

  return (
    <div className="container auth-container">
      <header>
        <h1>{t('login.title')}</h1>
      </header>
      <form onSubmit={ingresar}>
        <div className="form-group">
          <label htmlFor="username">{t('login.usuario')}</label>
          <input 
            type="text" 
            id="username" 
            ref={usernameRef}
            className={fieldErrors.username ? 'input-error' : ''}
          />
          {fieldErrors.username && <span className="error-text">{fieldErrors.username}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="password">{t('login.contrasena')}</label>
          <input 
            type="password" 
            id="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            className={fieldErrors.password ? 'input-error' : ''}
          />
          {fieldErrors.password && <span className="error-text">{fieldErrors.password}</span>}
        </div>
        <button type="submit">{t('login.ingresar')}</button>
      </form>
      <p className="register-link">{t('login.noCuenta')} <Link to="/registro">{t('login.registrate')}</Link></p>
    </div>
  )
}

export default Login
