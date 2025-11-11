import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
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

const GraficaProductosCategoria = () => {
    const { productos } = useSelector(state => state.productos);
    const { categorias } = useSelector(state => state.categorias);
    const [chartData, setChartData] = useState(null);

    useEffect(() => {
        // Si no hay productos, no hay nada que graficar
        if (!productos || productos.length === 0) {
            setChartData(null);
            return;
        }

        // Contar productos por categoría.
        // Soportar diferentes formas en que la API puede devolver la categoría:
        // - como id string en producto.categoria
        // - como objeto con _id y nombre en producto.categoria
        // - cuando no hay lista de `categorias` disponible, extraer nombres desde productos
        const conteo = {};

        // Si tenemos categorías enviadas por props, inicializamos el conteo con ellas
        if (Array.isArray(categorias) && categorias.length > 0) {
            categorias.forEach(cat => {
                conteo[cat.nombre] = 0;
            });
        }

        productos.forEach(producto => {
            // Normalizar valor de categoría desde el producto
            const prodCatRaw = producto.categoria;
            let prodCatId = null;
            let prodCatNombre = null;

            if (!prodCatRaw) {
                prodCatNombre = 'Sin categoría';
            } else if (typeof prodCatRaw === 'object') {
                prodCatId = prodCatRaw._id || null;
                prodCatNombre = prodCatRaw.nombre || null;
            } else {
                // Puede ser un id o incluso el nombre directamente
                prodCatId = String(prodCatRaw);
            }

            // Intentar encontrar la categoría por id o por nombre en la lista de categorías
            let categoria = null;
            if (Array.isArray(categorias) && categorias.length > 0) {
                if (prodCatId) {
                    categoria = categorias.find(c => c._id === prodCatId);
                }
                if (!categoria && prodCatNombre) {
                    categoria = categorias.find(c => c.nombre === prodCatNombre);
                }
            }

            // Determinar etiqueta final
            const etiqueta = (categoria && categoria.nombre) || prodCatNombre || prodCatId || 'Sin categoría';

            if (!conteo.hasOwnProperty(etiqueta)) {
                conteo[etiqueta] = 0;
            }
            conteo[etiqueta]++;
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

        // Log para depuración en consola del navegador
        // Muestra el conteo calculado y los labels/data antes de renderizar la gráfica
        try {
            // eslint-disable-next-line no-console
            console.debug('GraficaProductosCategoria - conteo:', conteo);
        } catch (e) {}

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
