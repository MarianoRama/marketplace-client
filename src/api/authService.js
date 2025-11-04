import api from './api';

// Auth endpoints
export const authService = {
    // POST /v1/auth/register
    register: async (userData) => {
        try {
            const response = await api.post('/v1/auth/register', userData);
            return { success: true, data: response.data };
        } catch (error) {
            return { 
                success: false, 
                error: error.response?.data?.error || error.message 
            };
        }
    },

    // POST /v1/auth/login
    login: async (credentials) => {
        try {
            const response = await api.post('/v1/auth/login', credentials);
            return { success: true, data: response.data };
        } catch (error) {
            return { 
                success: false, 
                error: error.response?.data?.error || error.message 
            };
        }
    }
};

export default authService;
