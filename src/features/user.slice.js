import { createSlice } from "@reduxjs/toolkit";

// Verificar si hay un token guardado en localStorage al iniciar
const tokenGuardado = localStorage.getItem('token');

const initialState = {
  logged: !!tokenGuardado, // Si hay token, el usuario está logueado
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    loguear: (state) => {
      state.logged = true;
    },
    desloguear: (state) => {
      state.logged = false;
      // Limpiar localStorage al hacer logout
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
  },
});

export const { loguear, desloguear } = userSlice.actions;

export default userSlice.reducer;
