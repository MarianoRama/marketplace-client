import api from './api';

// Categorias endpoints
export const categoriasService = {
    // GET /v1/categorias - Listar categorías
    listar: async () => {
        try {
            const response = await api.get('/v1/categorias');
            return { success: true, data: response.data };
        } catch (error) {
            return { 
                success: false, 
                error: error.response?.data?.error || error.message 
            };
        }
    }
};

export default categoriasService;
