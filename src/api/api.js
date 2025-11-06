import axios from 'axios';

// En desarrollo usa el proxy de Vite, en producción usa la URL completa
const api = axios.create({
    baseURL: import.meta.env.DEV ? '' : 'https://obligatorio-fs-five.vercel.app'
});

// Interceptor para agregar el token a cada request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        // Incluir el idioma seleccionado en las peticiones para que el backend pueda localizar mensajes
        const idioma = localStorage.getItem('idioma') || 'es';
        config.headers['Accept-Language'] = idioma;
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
        if (error.response?.status === 401) {
            // Token inválido o expirado - limpiar storage y redirigir a login
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/';
        }
        return Promise.reject(error);
    }
);

export default api;
