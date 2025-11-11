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
                error: error.response?.data?.error || error.message,
                status: error.response?.status,
                raw: error.response?.data
            };
        }
    },

    // GET /v1/usuarios/informe-uso - Obtener informe de uso del usuario autenticado
    obtenerInformeUso: async () => {
        try {
            const response = await api.get('/v1/usuarios/informe-uso');
            return { success: true, data: response.data };
        } catch (error) {
            // No loguear error 404, es esperado si el endpoint no existe
            if (error.response?.status !== 404) {
                console.error('usuariosService.obtenerInformeUso error:', error);
            }
            return {
                success: false,
                error: error.response?.data?.error || error.message,
                status: error.response?.status,
                raw: error.response?.data
            };
        }
    }
};

export default usuariosService;
