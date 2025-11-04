import { useRef } from "react"
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router"
import { loguear } from "../features/user.slice";

const login = () => {

    const campo = useRef(null);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const ingresar = e => {
        e.preventDefault();
        const usuario = campo.current.value;
        console.log(usuario);
        if (usuario === "a") {
            localStorage.setItem("user", "a");
            dispatch(loguear());
            navigate("/dashboard");
        }
    }

    return (
        <div className="container auth-container">
            <header>
                <h1>🌤️ Login</h1>
            </header>
            <form>
                <div className="form-group">
                    <label htmlFor="username">Usuario:</label>
                    <input type="text" id="username" ref={campo} />
                    <span className="error">Este campo es obligatorio</span>
                    {/* error && <span className="error">Este campo es obligatorio</span> */}
                </div>
                <div className="form-group">
                    <label htmlFor="password">Contraseña:</label>
                    <input type="password" id="password" />
                    <span className="error">Este campo es obligatorio</span>
                </div>
                <button type="button" onClick={ingresar}>
                    Ingresar
                </button>
            </form>
            <p className="register-link">
                ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
            </p>
        </div>

    )
}

export default login