import { useEffect, useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from 'chart.js';

// Registrar componentes de Chart.js
ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

const GraficaProductosPublicos = ({ productos }) => {
    const [chartData, setChartData] = useState(null);
    const [stats, setStats] = useState({ publicos: 0, privados: 0 });

    useEffect(() => {
        if (!productos || productos.length === 0) {
            setChartData(null);
            setStats({ publicos: 0, privados: 0 });
            return;
        }

        // Contar productos públicos vs privados
        const publicos = productos.filter(p => p.publico === true).length;
        const privados = productos.length - publicos;

        setStats({ publicos, privados });

        setChartData({
            labels: ['Productos Públicos', 'Productos Privados'],
            datasets: [
                {
                    label: 'Cantidad',
                    data: [publicos, privados],
                    backgroundColor: [
                        'rgba(54, 162, 235, 0.7)',
                        'rgba(255, 99, 132, 0.7)',
                    ],
                    borderColor: [
                        'rgba(54, 162, 235, 1)',
                        'rgba(255, 99, 132, 1)',
                    ],
                    borderWidth: 2,
                    hoverOffset: 10
                }
            ]
        });
    }, [productos]);

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    padding: 20,
                    font: {
                        size: 13
                    },
                    color: '#333'
                }
            },
            title: {
                display: true,
                text: '🌍 Productos Públicos vs Privados',
                font: {
                    size: 18,
                    weight: 'bold'
                },
                color: '#333',
                padding: {
                    bottom: 20
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        const label = context.label || '';
                        const value = context.parsed || 0;
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                        return `${label}: ${value} (${percentage}%)`;
                    }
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
            <Doughnut data={chartData} options={options} />
            <div style={{ 
                textAlign: 'center', 
                marginTop: '1rem', 
                fontSize: '0.95rem',
                color: '#555'
            }}>
                <strong>Total: {stats.publicos + stats.privados} productos</strong>
            </div>
        </div>
    );
};

export default GraficaProductosPublicos;
