import api from './api';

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
    listarPublicos: async () => {
        try {
            const response = await api.get('/v1/productos/publicos');
            return { success: true, data: response.data };
        } catch (error) {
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
