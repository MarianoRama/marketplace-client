// Exportación centralizada de todos los servicios
export { authService } from './authService';
export { productosService } from './productosService';
export { categoriasService } from './categoriasService';
export { usuariosService } from './usuariosService';

// También exportar la instancia de axios por si se necesita
export { default as api } from './api';
