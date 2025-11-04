import { Link } from 'react-router'

const NoEncontrado = () => {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '50px' }}>
      <h1>404 - Página no encontrada</h1>
      <p>La página que buscas no existe.</p>
      <Link to="/" style={{ color: '#007bff', textDecoration: 'underline' }}>
        Volver al inicio
      </Link>
    </div>
  )
}

export default NoEncontrado
