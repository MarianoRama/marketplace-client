import { Link } from "react-router"

const Registro = () => {
    return (
        <div className="container auth-container">
            <header>
                <h1>🌤️ Registro</h1>
            </header>
            <form>
                <div className="form-group">
                    <label htmlFor="username">Usuario:</label>
                    <input type="text" id="username" required="" />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Contraseña:</label>
                    <input type="password" id="password" required="" />
                </div>
                <button type="submit">Registrarse</button>
            </form>
            <p className="login-link">
                ¿Ya tienes cuenta? <Link to="/">Ingresa aquí</Link>
            </p>
        </div>

    )
}

export default Registro