import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';

// Registrar componentes de Chart.js
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const GraficaProductosPrecio = () => {
    const { productos } = useSelector(state => state.productos);
    const [chartData, setChartData] = useState(null);

    useEffect(() => {
        if (!productos || productos.length === 0) {
            setChartData(null);
            return;
        }

        // Ordenar productos por precio
        const productosOrdenados = [...productos].sort((a, b) => a.precio - b.precio);

        // Tomar máximo 15 productos para que no se sature la gráfica
        const productosMostrar = productosOrdenados.slice(0, 15);

        const labels = productosMostrar.map(p => 
            p.nombre.length > 15 ? p.nombre.substring(0, 15) + '...' : p.nombre
        );
        const data = productosMostrar.map(p => p.precio);

        setChartData({
            labels,
            datasets: [
                {
                    label: 'Precio (USD)',
                    data,
                    fill: true,
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 3,
                    pointBackgroundColor: 'rgba(75, 192, 192, 1)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    tension: 0.4
                }
            ]
        });
    }, [productos]);

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            title: {
                display: true,
                text: '💰 Distribución de Precios',
                font: {
                    size: 18,
                    weight: 'bold'
                },
                color: '#333'
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return `Precio: $${context.parsed.y.toFixed(2)}`;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    callback: function(value) {
                        return '$' + value.toFixed(2);
                    },
                    color: '#666'
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            x: {
                ticks: {
                    maxRotation: 45,
                    minRotation: 45,
                    color: '#666',
                    font: {
                        size: 10
                    }
                },
                grid: {
                    display: false
                }
            }
        }
    };

    if (!chartData) {
        return (
            <div className="chart-container">
                <p style={{ textAlign: 'center', color: '#666', padding: '2rem' }}>
                    No hay datos disponibles para mostrar la gráfica
                </p>
            </div>
        );
    }

    return (
        <div className="chart-container">
            <Line data={chartData} options={options} />
        </div>
    );
};

export default GraficaProductosPrecio;
