import api from './api';
import axios from 'axios';

// Productos endpoints
export const productosService = {
    // GET /v1/productos/ - Listar productos (requiere auth)
    // GET /v1/productos/ - Listar productos (requiere auth)
    // params puede incluir:
    //  - filtro: 'todos' | 'semana' | 'mes' | 'rango'
    //  - desde: ISO date string (ej: 2025-11-01)
    //  - hasta: ISO date string
    // Devuelve { success: true, data: [...productos], meta: { filtro, total, desde, hasta } }
    listar: async (params = {}) => {
        try {
            const response = await api.get('/v1/productos/', { params });
            const payload = response.data;

            // Si el backend devuelve directamente un array
            if (Array.isArray(payload)) {
                return { success: true, data: payload, meta: null };
            }

            // Si devuelve { productos: [...], filtro, total }
            if (payload && Array.isArray(payload.productos)) {
                const productos = payload.productos;
                const meta = {
                    filtro: payload.filtro || params.filtro || null,
                    total: typeof payload.total === 'number' ? payload.total : productos.length,
                    desde: payload.desde || params.desde || null,
                    hasta: payload.hasta || params.hasta || null
                };
                return { success: true, data: productos, meta };
            }

            // Otros posibles formatos
            if (payload && Array.isArray(payload.data)) {
                return { success: true, data: payload.data, meta: null };
            }

            if (payload && Array.isArray(payload.results)) {
                return { success: true, data: payload.results, meta: null };
            }

            // Si no hay array, devolver payload en raw (no romper)
            return { success: true, data: [], meta: { raw: payload } };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.error || error.message,
                status: error.response?.status,
                raw: error.response?.data
            };
        }
    },

    // GET /v1/productos/publicos - Listar productos públicos (sin auth)
    // Hacer la petición relativa para que el proxy de Vite (dev) la redirija correctamente.
    // Agregar logs y devolver más información en caso de error para facilitar depuración.
    listarPublicos: async () => {
        try {
            // En desarrollo usamos la petición relativa (Vite proxy).
            // En producción debemos apuntar al backend público directamente.
            const baseURL = 'https://obligatorio-fs-five.vercel.app';
            const url = `${baseURL}/v1/productos/publicos`;
            const response = await axios.get(url);
            return { success: true, data: response.data };
        } catch (error) {
            // Registrar info útil en consola para ayudar a depurar desde el navegador
            console.error('productosService.listarPublicos error:', error.response || error.message || error);
            return {
                success: false,
                error: error.response?.data || error.message,
                status: error.response?.status,
                raw: error.response?.data
            };
        }
    },

    // POST /v1/productos/ - Crear producto
    crear: async (productoData) => {
        try {
            const response = await api.post('/v1/productos/', productoData);
            return { success: true, data: response.data };
        } catch (error) {
            return { 
                success: false, 
                error: error.response?.data?.error || error.message 
            };
        }
    },

    // PATCH /v1/productos/:id - Modificar producto
    modificar: async (id, productoData) => {
        try {
            const response = await api.patch(`/v1/productos/${id}`, productoData);
            return { success: true, data: response.data };
        } catch (error) {
            return { 
                success: false, 
                error: error.response?.data?.error || error.message 
            };
        }
    },

    // DELETE /v1/productos/:id - Eliminar producto
    eliminar: async (id) => {
        try {
            const response = await api.delete(`/v1/productos/${id}`);
            return { success: true, data: response.data };
        } catch (error) {
            return { 
                success: false, 
                error: error.response?.data?.error || error.message 
            };
        }
    }
};

export default productosService;
