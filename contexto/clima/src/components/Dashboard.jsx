import { useEffect } from "react"
import { useNavigate } from "react-router";

const Dashboard = () => {

    const navigate = useNavigate();

    useEffect(() => {
        const user = localStorage.getItem("user");
        if (!user) {
            navigate("/");
        }

    }, [])

    return (
        <div className="container">
            <div className="search-box">
                <label htmlFor="latitude">Latitud:</label>
                <input type="number" id="latitude" placeholder="-34.9011" step="any" />
                <label htmlFor="longitude">Longitud:</label>
                <input type="number" id="longitude" placeholder="-56.1645" step="any" />
                <button>Buscar</button>
                <button>
                    <i className="fas fa-spinner fa-spin" />
                </button>
            </div>
            <div className="chart-container">
                <canvas id="temperatureChart" className="chart" />
            </div>
        </div>

    )
}

export default Dashboard