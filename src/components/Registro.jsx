import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router'
import { authService } from '../api'
import { loguear } from '../features/user.slice'
import { registerSchema, validateAuth } from '../validators/auth.validators'
import { useTranslation } from 'react-i18next'

const Registro = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [msg, setMsg] = useState(null)
  const [fieldErrors, setFieldErrors] = useState({})
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isAuth = useSelector((state) => state.user.logged)
  const { t } = useTranslation()

  // Si ya está logueado, redirigir al dashboard
  useEffect(() => {
    if (isAuth) {
      navigate('/dashboard', { replace: true })
    }
  }, [isAuth, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMsg(null)
    setFieldErrors({})
    
    const datosRegistro = { username, password, confirmPassword }
    
    // Validar con Joi antes de enviar
    const validation = validateAuth(registerSchema, datosRegistro)
    
    if (!validation.valid) {
      setFieldErrors(validation.errors)
      setMsg({ type: 'error', text: t('login.porFavorCorrige') })
      return
    }

    const result = await authService.register(datosRegistro)
    if (result.success && result.data.token) {
      localStorage.setItem('token', result.data.token)
      localStorage.setItem('user', username)
      dispatch(loguear())
      setMsg({ type: 'success', text: 'Registro exitoso' })
      navigate('/dashboard')
    } else {
      setMsg({ type: 'error', text: result.error || t('registro.errorRegistro') })
    }
  }

  return (
    <div className="container auth-container">
      <header>
        <h1>{t('registro.title')}</h1>
      </header>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">{t('login.usuario')}</label>
          <input 
            id="username" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)}
            className={fieldErrors.username ? 'input-error' : ''}
          />
          {fieldErrors.username && <span className="error-text">{fieldErrors.username}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="password">{t('login.contrasena')}</label>
          <input 
            id="password" 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            className={fieldErrors.password ? 'input-error' : ''}
          />
          {fieldErrors.password && <span className="error-text">{fieldErrors.password}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="confirm">{t('registro.confirmar') || 'Confirmar contraseña:'}</label>
          <input 
            id="confirm" 
            type="password" 
            value={confirmPassword} 
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={fieldErrors.confirmPassword ? 'input-error' : ''}
          />
          {fieldErrors.confirmPassword && <span className="error-text">{fieldErrors.confirmPassword}</span>}
        </div>
        <button type="submit">{t('registro.registrarse')}</button>
      </form>
      {msg && <div className={msg.type === 'error' ? 'error' : 'success'}>{msg.text}</div>}
      <p className="register-link">{t('registro.yaTienesCuenta')} <Link to="/">{t('login.ingresar')}</Link></p>
    </div>
  )
}

export default Registro
