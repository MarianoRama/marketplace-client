import { configureStore } from '@reduxjs/toolkit'
import userReducer from '../features/user.slice'
import productosReducer from '../features/productos.slice'
import categoriasReducer from '../features/categorias.slice'

export const store = configureStore({
  reducer: {
    user: userReducer,
    productos: productosReducer,
    categorias: categoriasReducer,
  },
})
