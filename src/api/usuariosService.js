import api from './api';

// Usuarios endpoints
export const usuariosService = {
    // PATCH /v1/usuarios/cambio-plan - Cambiar plan de usuario
    cambioPlan: async () => {
        try {
            const response = await api.patch('/v1/usuarios/cambio-plan');
            return { success: true, data: response.data };
        } catch (error) {
            return { 
                success: false, 
                error: error.response?.data?.error || error.message 
            };
        }
    }
};

export default usuariosService;
