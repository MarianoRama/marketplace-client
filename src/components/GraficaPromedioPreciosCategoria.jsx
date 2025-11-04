import { useEffect, useState } from 'react';
import { Pie } from 'react-chartjs-2';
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

const GraficaPromedioPreciosCategoria = ({ productos, categorias }) => {
    const [chartData, setChartData] = useState(null);

    useEffect(() => {
        if (!productos || !categorias || productos.length === 0) {
            setChartData(null);
            return;
        }

        // Calcular promedio de precios por categoría
        const promedios = {};
        const conteos = {};

        categorias.forEach(cat => {
            promedios[cat.nombre] = 0;
            conteos[cat.nombre] = 0;
        });

        productos.forEach(producto => {
            const categoria = categorias.find(c => c._id === producto.categoria);
            if (categoria && producto.precio) {
                promedios[categoria.nombre] += producto.precio;
                conteos[categoria.nombre]++;
            }
        });

        // Calcular promedios
        const labels = [];
        const data = [];

        Object.keys(promedios).forEach(catNombre => {
            if (conteos[catNombre] > 0) {
                labels.push(catNombre);
                data.push((promedios[catNombre] / conteos[catNombre]).toFixed(2));
            }
        });

        if (labels.length === 0) {
            setChartData(null);
            return;
        }

        // Colores variados para el gráfico de pastel
        const backgroundColors = [
            'rgba(255, 99, 132, 0.7)',
            'rgba(54, 162, 235, 0.7)',
            'rgba(255, 206, 86, 0.7)',
            'rgba(75, 192, 192, 0.7)',
            'rgba(153, 102, 255, 0.7)',
            'rgba(255, 159, 64, 0.7)',
            'rgba(199, 199, 199, 0.7)',
            'rgba(83, 102, 255, 0.7)',
            'rgba(233, 30, 99, 0.7)',
            'rgba(0, 188, 212, 0.7)',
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
            'rgba(233, 30, 99, 1)',
            'rgba(0, 188, 212, 1)',
        ];

        setChartData({
            labels,
            datasets: [
                {
                    label: 'Precio Promedio',
                    data,
                    backgroundColor: backgroundColors.slice(0, labels.length),
                    borderColor: borderColors.slice(0, labels.length),
                    borderWidth: 2,
                    hoverOffset: 15
                }
            ]
        });
    }, [productos, categorias]);

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    padding: 15,
                    font: {
                        size: 12
                    },
                    color: '#333'
                }
            },
            title: {
                display: true,
                text: '💵 Precio Promedio por Categoría',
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
                        return `${label}: $${value} (promedio)`;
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
            <Pie data={chartData} options={options} />
        </div>
    );
};

export default GraficaPromedioPreciosCategoria;
