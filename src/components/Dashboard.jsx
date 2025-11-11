import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { fetchProductos } from '../features/productos.slice'
import { fetchCategorias } from '../features/categorias.slice'
import { desloguear } from '../features/user.slice'
import CambioPlan from './dashboard/CambioPlan'
import FormProducto from './dashboard/FormProducto'
import FiltrosProductos from './dashboard/FiltrosProductos'
import InformeUso from './dashboard/InformeUso'
import ListaProductos from './dashboard/ListaProductos'
import GraficaProductosCategoria from './dashboard/GraficaProductosCategoria'
import GraficaProductosPrecio from './dashboard/GraficaProductosPrecio'
import ProductosPublicos from './dashboard/ProductosPublicos'

const Dashboard = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      dispatch(desloguear())
      return
    }

    // Cargar datos iniciales
    dispatch(fetchProductos('todos'))
    dispatch(fetchCategorias())
  }, [dispatch])

  return (
    <div className="container dashboard-container">
      <CambioPlan />
      <FormProducto />
      
      <section className="list-section">
        <h3>📦 Mis Productos</h3>
        <FiltrosProductos />
        <InformeUso />
        <ListaProductos />
      </section>

      <section className="graficas-section">
        <h3>📊 Estadísticas</h3>
        <div className="graficas-container">
          <GraficaProductosCategoria />
          <GraficaProductosPrecio />
        </div>
      </section>

      <ProductosPublicos />
    </div>
  )
}

export default Dashboard
