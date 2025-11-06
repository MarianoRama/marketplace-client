import api from './api';

// Usuarios endpoints
export const usuariosService = {
    // POST /v1/usuarios/cambio-plan - Cambiar plan de usuario
    cambioPlan: async () => {
        const path = '/v1/usuarios/cambio-plan';
        try {
            const response = await api.post(path);
            return { success: true, data: response.data };
        } catch (error) {
            const status = error.response?.status;
            const raw = error.response?.data;
            if (status === 404) {
                try {
                    const respPatch = await api.patch(path);
                    return { success: true, data: respPatch.data };
                } catch (errPatch) {
                    return {
                        success: false,
                        error: errPatch.response?.data?.error || errPatch.message,
                        status: errPatch.response?.status,
                        raw: errPatch.response?.data
                    };
                }
            }

            return {
                success: false,
                error: raw?.error || error.message,
                status,
                raw
            };
        }
    }
    ,
    // GET /v1/usuarios/informe-uso - Obtener informe de uso del usuario autenticado
    obtenerInformeUso: async () => {
        try {
            const response = await api.get('/v1/usuarios/informe-uso');
            return { success: true, data: response.data };
        } catch (error) {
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
