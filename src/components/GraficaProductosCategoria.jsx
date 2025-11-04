import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';

// Registrar componentes de Chart.js
ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const GraficaProductosCategoria = ({ productos, categorias }) => {
    const [chartData, setChartData] = useState(null);

    useEffect(() => {
        if (!productos || !categorias || productos.length === 0) {
            setChartData(null);
            return;
        }

        // Contar productos por categoría
        const conteo = {};
        categorias.forEach(cat => {
            conteo[cat.nombre] = 0;
        });

        productos.forEach(producto => {
            const categoria = categorias.find(c => c._id === producto.categoria);
            if (categoria) {
                conteo[categoria.nombre]++;
            }
        });

        // Preparar datos para la gráfica
        const labels = Object.keys(conteo);
        const data = Object.values(conteo);

        // Colores dinámicos
        const backgroundColors = [
            'rgba(255, 99, 132, 0.6)',
            'rgba(54, 162, 235, 0.6)',
            'rgba(255, 206, 86, 0.6)',
            'rgba(75, 192, 192, 0.6)',
            'rgba(153, 102, 255, 0.6)',
            'rgba(255, 159, 64, 0.6)',
            'rgba(199, 199, 199, 0.6)',
            'rgba(83, 102, 255, 0.6)',
        ];

        const borderColors = [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(255, 206, 86, 1)',
            'rgba(75, 192, 192, 1)',
            'rgba(153, 102, 255, 1)',
            'rgba(255, 159, 64, 1)',
            'rgba(199, 199, 199, 1)',
            'rgba(83, 102, 255, 1)',
        ];

        setChartData({
            labels,
            datasets: [
                {
                    label: 'Cantidad de Productos',
                    data,
                    backgroundColor: backgroundColors.slice(0, labels.length),
                    borderColor: borderColors.slice(0, labels.length),
                    borderWidth: 2,
                }
            ]
        });
    }, [productos, categorias]);

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            title: {
                display: true,
                text: '📊 Productos por Categoría',
                font: {
                    size: 18,
                    weight: 'bold'
                },
                color: '#333'
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return `Cantidad: ${context.parsed.y} producto${context.parsed.y !== 1 ? 's' : ''}`;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    stepSize: 1,
                    color: '#666'
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            x: {
                ticks: {
                    color: '#666'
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
            <Bar data={chartData} options={options} />
        </div>
    );
};

export default GraficaProductosCategoria;
