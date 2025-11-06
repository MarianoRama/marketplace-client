import api from './api';
import axios from 'axios';

// Productos endpoints
export const productosService = {
    // GET /v1/productos/ - Listar productos (requiere auth)
    listar: async () => {
        try {
            const response = await api.get('/v1/productos/');
            return { success: true, data: response.data };
        } catch (error) {
            return { 
                success: false, 
                error: error.response?.data?.error || error.message 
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
            const baseURL = import.meta.env.DEV ? '' : 'https://obligatorio-fs-five.vercel.app';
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
