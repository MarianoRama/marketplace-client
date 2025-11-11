import { createSlice } from "@reduxjs/toolkit";
import { productosService } from '../api';
import { toast } from 'react-toastify';

const initialState = {
    productos: [],
    publicos: [],
    loading: false,
    loadingPublicos: false,
    filtro: 'todos',
    totalProductos: 0
};

const productosSlice = createSlice({
    name: "productos",
    initialState,
    reducers: {
        setProductos: (state, action) => {
            state.productos = action.payload;
            state.totalProductos = Array.isArray(action.payload) ? action.payload.length : 0;
        },
        setPublicos: (state, action) => {
            state.publicos = action.payload;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setLoadingPublicos: (state, action) => {
            state.loadingPublicos = action.payload;
        },
        setFiltro: (state, action) => {
            state.filtro = action.payload;
        },
        limpiarProductos: (state) => {
            state.productos = [];
            state.publicos = [];
            state.totalProductos = 0;
            state.filtro = 'todos';
        }
    }
});

// Actions básicas
export const {
    setProductos,
    setPublicos,
    setLoading,
    setLoadingPublicos,
    setFiltro,
    limpiarProductos
} = productosSlice.actions;

// Thunks (acciones asíncronas) - como en clima
export const fetchProductos = (filtroParam = 'todos') => async (dispatch) => {
    dispatch(setLoading(true));
    dispatch(setFiltro(filtroParam));
    
    const filtroFecha = filtroParam === 'todos' ? null : filtroParam;
    const result = await productosService.listar(filtroFecha);
    
    dispatch(setLoading(false));

    if (result.success) {
        dispatch(setProductos(result.data || []));
    } else {
        // Solo mostrar error si no es 400, 401, 403 o 404
        if (result.status && ![400, 401, 403, 404].includes(result.status)) {
            const errorMsg = typeof result.error === 'string' ? result.error : 'Error al cargar productos';
            toast.error(errorMsg);
        }
        dispatch(setProductos([]));
    }
};

export const fetchPublicos = () => async (dispatch) => {
    dispatch(setLoadingPublicos(true));
    const result = await productosService.listarPublicos();
    dispatch(setLoadingPublicos(false));
    
    if (result.success) {
        let productosPublicos = [];
        
        if (Array.isArray(result.data)) {
            productosPublicos = result.data;
        } else if (result.data && Array.isArray(result.data.productos)) {
            productosPublicos = result.data.productos;
        } else if (result.data && Array.isArray(result.data.data)) {
            productosPublicos = result.data.data;
        } else if (result.data && Array.isArray(result.data.results)) {
            productosPublicos = result.data.results;
        }

        dispatch(setPublicos(productosPublicos));
    } else {
        dispatch(setPublicos([]));
    }
};

export const crearProducto = (datos) => async (dispatch, getState) => {
    if (!datos.categoria) {
        toast.error('Debes seleccionar una categoría');
        return;
    }

    dispatch(setLoading(true));
    const result = await productosService.crear(datos);
    dispatch(setLoading(false));
    
    if (result.success) {
        toast.success('Producto creado correctamente');
        const { filtro } = getState().productos;
        dispatch(fetchProductos(filtro));
    } else {
        toast.error(result.error || 'Error al crear producto');
    }
};

export const editarProducto = (editando) => async (dispatch, getState) => {
    if (!editando.categoria) {
        toast.error('Debes seleccionar una categoría');
        return;
    }

    dispatch(setLoading(true));
    const { _id, ...datos } = editando;
    const result = await productosService.modificar(_id, datos);
    dispatch(setLoading(false));
    
    if (result.success) {
        toast.success('Producto actualizado correctamente');
        const { filtro } = getState().productos;
        dispatch(fetchProductos(filtro));
    } else {
        toast.error(result.error || 'Error al actualizar producto');
    }
};

export const eliminarProducto = (id, nombre) => async (dispatch, getState) => {
    dispatch(setLoading(true));
    const result = await productosService.eliminar(id);
    dispatch(setLoading(false));
    
    if (result.success) {
        toast.success('Producto eliminado correctamente');
        const { filtro } = getState().productos;
        dispatch(fetchProductos(filtro));
    } else {
        toast.error(result.error || 'Error al eliminar producto');
    }
};

export default productosSlice.reducer;
