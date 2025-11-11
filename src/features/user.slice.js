import { createSlice } from "@reduxjs/toolkit";
import { usuariosService } from '../api';
import { toast } from 'react-toastify';

// Verificar si hay un token guardado en localStorage al iniciar
const tokenGuardado = localStorage.getItem('token');

const initialState = {
  logged: !!tokenGuardado, // Si hay token, el usuario está logueado
  informe: null,
  loading: false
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
      state.informe = null;
      // Limpiar localStorage al hacer logout
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
    setInforme: (state, action) => {
      state.informe = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  },
});

// Actions básicas
export const { loguear, desloguear, setInforme, setLoading } = userSlice.actions;

// Thunks (acciones asíncronas)
export const fetchInformeUso = () => async (dispatch) => {
    const result = await usuariosService.obtenerInformeUso();
    if (result.success) {
        dispatch(setInforme(result.data));
    } else {
        dispatch(setInforme(null));
    }
};

export const toggleInforme = () => (dispatch, getState) => {
    const { informe } = getState().user;
    if (informe) {
        dispatch(setInforme(null));
    } else {
        dispatch(fetchInformeUso());
    }
};

export const cambiarPlanAPremium = () => async (dispatch) => {
    dispatch(setLoading(true));
    const result = await usuariosService.cambioPlan();
    dispatch(setLoading(false));
    
    if (result.success) {
        toast.success('Plan actualizado correctamente');
        dispatch(fetchInformeUso());
    } else {
        const errorMsg = typeof result.error === 'string' 
            ? result.error 
            : (result.error && (result.error.message || result.error)) || 'Error al cambiar plan';
        toast.error(`${errorMsg}${result.status ? ' (Status: ' + result.status + ')' : ''}`);
    }
};

export default userSlice.reducer;
