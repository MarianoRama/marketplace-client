import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router'
import { authService } from '../api'
import { loguear } from '../features/user.slice'

const Registro = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMsg(null)
    if (password !== confirmPassword) {
      setMsg({ type: 'error', text: 'Las contraseñas no coinciden' })
      return
    }

    const result = await authService.register({ username, password, confirmPassword })
    if (result.success && result.data.token) {
      localStorage.setItem('token', result.data.token)
      localStorage.setItem('user', username)
      dispatch(loguear())
      setMsg({ type: 'success', text: 'Registro exitoso' })
      navigate('/dashboard')
    } else {
      setMsg({ type: 'error', text: result.error || 'Error en el registro' })
    }
  }

  return (
    <div className="container auth-container">
      <header>
        <h1>Registro</h1>
      </header>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Usuario:</label>
          <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="password">Contraseña:</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="confirm">Confirmar contraseña:</label>
          <input id="confirm" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
        </div>
        <button type="submit">Registrarse</button>
      </form>
      {msg && <div className={msg.type === 'error' ? 'error' : 'success'}>{msg.text}</div>}
      <p className="login-link">¿Ya tienes cuenta? <Link to="/">Ingresa aquí</Link></p>
    </div>
  )
}

export default Registro
