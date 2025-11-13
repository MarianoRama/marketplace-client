import axios from 'axios';

// En desarrollo usa el proxy de Vite, en producción usa la URL completa
const api = axios.create({
    baseURL: import.meta.env.DEV ? '' : 'https://obligatorio-fs-five.vercel.app'
});

export default api;
