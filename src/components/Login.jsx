import { useRef, useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router'
import { authService } from '../api'
import { loguear } from '../features/user.slice'

const Login = () => {
  const usernameRef = useRef(null)
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState(null)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isAuth = useSelector((state) => state.user.logged)

  // Si ya está logueado, redirigir al dashboard
  useEffect(() => {
    if (isAuth) {
      navigate('/dashboard', { replace: true })
    }
  }, [isAuth, navigate])

  const ingresar = async (e) => {
    e.preventDefault()
    setMsg(null)
    const usuario = usernameRef.current.value
    const result = await authService.login({ username: usuario, password })
    if (result.success && result.data.token) {
      localStorage.setItem('token', result.data.token)
      localStorage.setItem('user', usuario)
      dispatch(loguear())
      navigate('/dashboard')
    } else {
      setMsg({ type: 'error', text: result.error || 'Error en el login' })
    }
  }

  return (
    <div className="container auth-container">
      <header>
        <h1>Login</h1>
      </header>
      <form>
        <div className="form-group">
          <label htmlFor="username">Usuario:</label>
          <input type="text" id="username" ref={usernameRef} />
        </div>
        <div className="form-group">
          <label htmlFor="password">Contraseña:</label>
          <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="button" onClick={ingresar}>Ingresar</button>
      </form>
      {msg && <div className={msg.type === 'error' ? 'error' : 'success'}>{msg.text}</div>}
      <p className="register-link">¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link></p>
    </div>
  )
}

export default Login
