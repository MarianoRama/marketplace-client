import DashboardHeader from './dashboard/DashboardHeader'
import FormProducto from './dashboard/FormProducto'
import FiltrosProductos from './dashboard/FiltrosProductos'
import InformeUso from './dashboard/InformeUso'
import ListaProductos from './dashboard/ListaProductos'
import GraficaProductosCategoria from './dashboard/GraficaProductosCategoria'
import GraficaProductosPrecio from './dashboard/GraficaProductosPrecio'
import ProductosPublicos from './dashboard/ProductosPublicos'
import { useDashboard } from '../hooks/useDashboard'
import { getDefaultImage } from '../utils/imageHelpers'
import { useTranslation } from 'react-i18next'

const Dashboard = () => {
  const { t } = useTranslation()
  const {
    productos,
    publicos,
    categorias,
    informe,
    loading,
    loadingPublicos,
    filtro,
    totalProductos,
    fetchProductos,
    fetchPublicos,
    handleCambioPlan,
    handleCrearProducto,
    handleEditarProducto,
    handleEliminarProducto,
    toggleInforme
  } = useDashboard()

  return (
    <div className="container dashboard-container">
      <DashboardHeader 
        informe={informe}
        loading={loading}
        onCambioPlan={handleCambioPlan}
      />

      <FormProducto 
        categorias={categorias}
        onSubmit={handleCrearProducto}
        loading={loading}
      />

      <section className="list-section">
        <h3>📦 Mis Productos</h3>

        <FiltrosProductos 
          filtro={filtro}
          loading={loading}
          onFiltrar={fetchProductos}
          totalProductos={totalProductos}
        />

        <InformeUso 
          informe={informe}
          loading={loading}
          onToggle={toggleInforme}
        />

        {loading ? (
          <p className="loading-text">Cargando productos...</p>
        ) : (
          <ListaProductos
            productos={productos}
            categorias={categorias}
            loading={loading}
            onEditar={handleEditarProducto}
            onEliminar={handleEliminarProducto}
            getDefaultImage={(categoriaId) => getDefaultImage(categoriaId, categorias)}
          />
        )}
      </section>

      {productos && productos.length > 0 && (
        <section className="graficas-section">
          <h2>
            <span>📈</span>
            {t('dashboard.graficasTitle')}
          </h2>
          <div className="graficas-container">
            <GraficaProductosCategoria 
              productos={productos} 
              categorias={categorias} 
            />
            <GraficaProductosPrecio 
              productos={productos} 
            />
          </div>
        </section>
      )}

      <ProductosPublicos 
        publicos={publicos}
        loading={loadingPublicos}
        onRefresh={fetchPublicos}
        getDefaultImage={(categoriaId) => getDefaultImage(categoriaId, categorias)}
      />
    </div>
  )
}

export default Dashboard
