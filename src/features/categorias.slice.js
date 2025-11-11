import { createSlice } from "@reduxjs/toolkit";
import { categoriasService } from '../api';

const initialState = {
    categorias: [],
    loading: false
};

const categoriasSlice = createSlice({
    name: "categorias",
    initialState,
    reducers: {
        setCategorias: (state, action) => {
            state.categorias = action.payload;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        limpiarCategorias: (state) => {
            state.categorias = [];
        }
    }
});

// Actions básicas
export const {
    setCategorias,
    setLoading,
    limpiarCategorias
} = categoriasSlice.actions;

// Thunks (acciones asíncronas)
export const fetchCategorias = () => async (dispatch) => {
    dispatch(setLoading(true));
    const result = await categoriasService.listar();
    dispatch(setLoading(false));
    
    if (result.success) {
        dispatch(setCategorias(result.data || []));
    } else {
        dispatch(setCategorias([]));
    }
};

export default categoriasSlice.reducer;
