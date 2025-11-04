import { useDispatch, useSelector } from "react-redux"
import { Link, NavLink, Outlet } from "react-router"
import { useNavigate } from "react-router";
import { desloguear } from "../features/user.slice";

const Contenedor = () => {

    const logueado = useSelector(state => state.user.logged);

    const navigate = useNavigate();
    const dispatch = useDispatch()

    const cerrarSesion = () => {
        localStorage.clear();
        dispatch(desloguear())
        navigate("/");
    }

    return (
        <>
            <header className="main-header">
                <div className="header-content">
                    <a href="index.html" className="app-logo">🌤️<span>Weather App</span></a>
                    {logueado && (
                        <button className="logout-btn" onClick={cerrarSesion} title="Cerrar sesión">
                            <i className="fas fa-sign-out-alt"></i>
                        </button>
                    )}

                </div>
            </header>

            <Outlet />

        </>
    )
}

export default Contenedor