import api from './api';
import axios from 'axios';

// Productos endpoints
export const productosService = {
    // GET /v1/productos/ - Listar productos con filtro opcional por fecha (requiere auth)
    // filtroFecha puede ser: null (todos), 'semana', 'mes', 'historico'
    listar: async (filtroFecha = null) => {
        try {
            let url = '/v1/productos/';
            if (filtroFecha && ['semana', 'mes', 'historico'].includes(filtroFecha)) {
                url += `?fecha=${filtroFecha}`;
            }
            const response = await api.get(url);
            const payload = response.data;

            // Si el backend devuelve un objeto con productos
            if (payload && Array.isArray(payload.productos)) {
                return { success: true, data: payload.productos };
            }

            // Si el backend devuelve directamente un array
            if (Array.isArray(payload)) {
                return { success: true, data: payload };
            }

            // Otros formatos posibles
            if (payload && Array.isArray(payload.data)) {
                return { success: true, data: payload.data };
            }

            return { success: true, data: [] };
        } catch (error) {
            const status = error.response?.status;
            const errorMsg = error.response?.data?.error || error.message;
            return {
                success: false,
                error: status === 404 ? 'Not Found' : errorMsg,
                status
            };
        }
    },

    // GET /v1/productos/publicos - Listar productos públicos con filtro opcional (sin auth)
    listarPublicos: async (filtroFecha = null) => {
        try {
            let url = '/v1/productos/publicos';
            if (filtroFecha && ['semana', 'mes', 'historico'].includes(filtroFecha)) {
                url += `?fecha=${filtroFecha}`;
            }
            const response = await api.get(url);
            const payload = response.data;

            // Manejar diferentes formatos de respuesta
            if (payload && Array.isArray(payload.productos)) {
                return { success: true, data: payload.productos };
            }
            if (Array.isArray(payload)) {
                return { success: true, data: payload };
            }
            if (payload && Array.isArray(payload.data)) {
                return { success: true, data: payload.data };
            }

            return { success: true, data: [] };
        } catch (error) {
            // No loguear error 404, es esperado si el endpoint no existe
            if (error.response?.status !== 404) {
                console.error('productosService.listarPublicos error:', error);
            }
            return {
                success: false,
                error: error.response?.data?.error || error.message
            };
        }
    },

    // GET /v1/productos/informe-uso - Obtener informe de uso del usuario autenticado
    obtenerInformeUso: async () => {
        try {
            const response = await api.get('/v1/productos/informe-uso');
            return { success: true, data: response.data };
        } catch (error) {
            // No loguear error 404, es esperado si el endpoint no existe
            if (error.response?.status !== 404) {
                console.error('productosService.obtenerInformeUso error:', error);
            }
            return { 
                success: false, 
                error: error.response?.data?.error || error.message 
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
                error: error.response?.data?.error || error.message,
                status: error.response?.status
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
                error: error.response?.data?.error || error.message,
                status: error.response?.status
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
                error: error.response?.data?.error || error.message,
                status: error.response?.status
            };
        }
    }
};

export default productosService;
