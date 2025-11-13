import api from './api';
import { store } from '../store/store';
import { desloguear } from '../features/user.slice';

/**
 * Configura los interceptors de axios para manejar autenticación
 * Este archivo debe ser importado en main.jsx para ejecutarse al iniciar la app
 */

// Interceptor para agregar el token a cada request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor para manejar respuestas y errores
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Manejar errores de autenticación (401) y autorización (403)
        // PERO NO en rutas de autenticación (login/register) donde 401 es esperado
        const isAuthRoute = error.config?.url?.includes('/auth/login') || 
                           error.config?.url?.includes('/auth/register');
        
        const isAuthError = error.response?.status === 401 || error.response?.status === 403;
        
        if (isAuthError && !isAuthRoute) {
            // Despachar acción de Redux para desloguear
            store.dispatch(desloguear());
            // Redirigir a login
            window.location.href = '/';
        }
        return Promise.reject(error);
    }
);
