import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { productosService, categoriasService, usuariosService } from '../api'
import { useTranslation } from 'react-i18next'
import { desloguear } from '../features/user.slice'
import { toast } from 'react-toastify'

export const useDashboard = () => {
  const dispatch = useDispatch()
  const [productos, setProductos] = useState([])
  const [publicos, setPublicos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [informe, setInforme] = useState(null)
  const [loading, setLoading] = useState(false)
  const [loadingPublicos, setLoadingPublicos] = useState(false)
  const [filtro, setFiltro] = useState('todos')
  const [totalProductos, setTotalProductos] = useState(null)
  const { t } = useTranslation()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      // No hay token, desloguear y dejar que ProtectedRoute redirija
      dispatch(desloguear())
      return
    }

    // Si hay token, intentar cargar datos (si no es válido, el interceptor manejará el error)
    fetchProductos('todos')
    fetchPublicos()
    fetchCategorias()
    fetchInformeUso()
  }, [])

  const fetchProductos = async (filtroParam = 'todos') => {
    setLoading(true)
    setFiltro(filtroParam)
    const filtroFecha = filtroParam === 'todos' ? null : filtroParam
    const result = await productosService.listar(filtroFecha)
    setLoading(false)

    if (result.success) {
      setProductos(result.data || [])
      setTotalProductos(Array.isArray(result.data) ? result.data.length : 0)
    } else {
      // Solo mostrar error si no es 400, 401, 403 o 404 (errores de auth/no encontrado)
      if (result.status && ![400, 401, 403, 404].includes(result.status)) {
        const errorMsg = typeof result.error === 'string' ? result.error : 'Error al cargar productos'
        toast.error(errorMsg)
      }
      setProductos([])
      setTotalProductos(0)
    }
  }

  const fetchPublicos = async () => {
    setLoadingPublicos(true)
    const result = await productosService.listarPublicos()
    setLoadingPublicos(false)
    
    if (result.success) {
      let productosPublicos = []
      
      if (Array.isArray(result.data)) {
        productosPublicos = result.data
      } else if (result.data && Array.isArray(result.data.productos)) {
        productosPublicos = result.data.productos
      } else if (result.data && Array.isArray(result.data.data)) {
        productosPublicos = result.data.data
      } else if (result.data && Array.isArray(result.data.results)) {
        productosPublicos = result.data.results
      }

      setPublicos(productosPublicos)
    } else {
      // Si falla, establecer array vacío en lugar de mostrar error
      setPublicos([])
    }
  }

  const fetchCategorias = async () => {
    const result = await categoriasService.listar()
    if (result.success) {
      setCategorias(result.data || [])
    } else {
      // Si falla, establecer array vacío
      setCategorias([])
    }
  }

  const fetchInformeUso = async () => {
    const result = await usuariosService.obtenerInformeUso()
    if (result.success) {
      setInforme(result.data)
    } else {
      // Si falla, no mostrar informe
      setInforme(null)
    }
  }

  const handleCambioPlan = async () => {
    try {
      setLoading(true)
      const result = await usuariosService.cambioPlan()
      setLoading(false)
      
      if (result.success) {
        toast.success(t('messages.planActualizado'))
        await fetchInformeUso()
      } else {
        const errorMsg = typeof result.error === 'string' 
          ? result.error 
          : (result.error && (result.error.message || result.error)) || 'Error al cambiar plan'
        toast.error(`${errorMsg}${result.status ? ' (Status: ' + result.status + ')' : ''}`)
      }
    } catch (err) {
      setLoading(false)
      toast.error(err.message || 'Error al cambiar plan')
    }
  }

  const handleCrearProducto = async (datos) => {
    if (!datos.categoria) {
      toast.error('Debes seleccionar una categoría')
      return
    }

    setLoading(true)
    const result = await productosService.crear(datos)
    setLoading(false)
    
    if (result.success) {
      toast.success(t('messages.productoCreado'))
      fetchProductos(filtro)
    } else {
      toast.error(result.error || 'Error al crear producto')
    }
  }

  const handleEditarProducto = async (editando) => {
    if (!editando.categoria) {
      toast.error('Debes seleccionar una categoría')
      return
    }

    setLoading(true)
    const { _id, ...datos } = editando
    const result = await productosService.modificar(_id, datos)
    setLoading(false)
    
    if (result.success) {
      toast.success(t('messages.productoActualizado'))
      fetchProductos(filtro)
    } else {
      toast.error(result.error || 'Error al actualizar producto')
    }
  }

  const handleEliminarProducto = async (id, nombre) => {
    if (!window.confirm(`¿Estás seguro de eliminar "${nombre}"?`)) {
      return
    }

    setLoading(true)
    const result = await productosService.eliminar(id)
    setLoading(false)
    
    if (result.success) {
      toast.success(t('messages.productoEliminado'))
      fetchProductos(filtro)
    } else {
      toast.error(result.error || 'Error al eliminar producto')
    }
  }

  const toggleInforme = () => {
    if (informe) {
      setInforme(null)
    } else {
      fetchInformeUso()
    }
  }

  return {
    // State
    productos,
    publicos,
    categorias,
    informe,
    loading,
    loadingPublicos,
    filtro,
    totalProductos,
    // Actions
    fetchProductos,
    fetchPublicos,
    handleCambioPlan,
    handleCrearProducto,
    handleEditarProducto,
    handleEliminarProducto,
    toggleInforme
  }
}
