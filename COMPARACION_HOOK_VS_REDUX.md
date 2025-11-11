# 🔄 Comparación: Custom Hook vs Redux Slice

## 📁 Estructura de Archivos

### ANTES (Custom Hook)
```
src/
├── hooks/
│   └── useDashboard.js                    ← 200+ líneas de lógica
├── components/
│   ├── Dashboard.jsx                      ← Simple, usa el hook
│   └── dashboard/
│       ├── FormProducto.jsx
│       ├── ListaProductos.jsx
│       └── ...
├── features/
│   └── user.slice.js                      ← Solo auth
└── store/
    └── store.js
```

### DESPUÉS (Redux Slices)
```
src/
├── features/
│   ├── user.slice.js                      ← Auth
│   └── productos.slice.js                 ← 250+ líneas con thunks
├── components/
│   ├── Dashboard.jsx                      ← Más limpio, usa dispatch
│   └── dashboard/
│       ├── FormProducto.jsx
│       ├── ListaProductos.jsx
│       └── ...
└── store/
    └── store.js                           ← Dos reducers
```

---

## 🎯 Flujo de Datos

### ANTES (Custom Hook)
```
┌─────────────────────────────────────────────────┐
│             Dashboard.jsx                       │
│                                                 │
│  const { productos, loading,                   │
│         handleCrearProducto } = useDashboard() │
│                                                 │
│  ┌──────────────────────────────────────┐     │
│  │      useDashboard.js (Hook)          │     │
│  │  - Estado local (useState)           │     │
│  │  - Efectos (useEffect)               │     │
│  │  - Funciones async                   │     │
│  │  - Llamadas API                      │     │
│  │  - Manejo de errores                 │     │
│  │  - Toast notifications               │     │
│  └──────────────────────────────────────┘     │
│                    ↓↑                           │
│         ┌──────────────────┐                   │
│         │    API Services   │                   │
│         └──────────────────┘                   │
└─────────────────────────────────────────────────┘
```

**Características:**
- ❌ Estado encapsulado en el hook
- ❌ No compartible entre componentes
- ❌ Difícil testing
- ❌ No hay DevTools
- ✅ Simple para apps pequeñas

---

### DESPUÉS (Redux Slices)
```
┌─────────────────────────────────────────────────────────┐
│                  Dashboard.jsx                          │
│                                                         │
│  const dispatch = useDispatch()                        │
│  const { productos, loading } = useSelector(...)       │
│                                                         │
│  dispatch(crearProducto(datos))  ────────┐             │
└─────────────────────────────────────────┼─────────────┘
                                          │
                                          ↓
                    ┌─────────────────────────────────┐
                    │      Redux Store (Global)       │
                    │  ┌───────────────────────────┐  │
                    │  │  productos.slice.js       │  │
                    │  │  - Reducers (state)       │  │
                    │  │  - Actions (dispatch)     │  │
                    │  │  - Thunks (async logic)   │  │
                    │  └───────────────────────────┘  │
                    │           ↓↑                     │
                    │  ┌──────────────────┐           │
                    │  │   API Services   │           │
                    │  └──────────────────┘           │
                    └─────────────────────────────────┘
                                          ↑
                    ┌─────────────────────┼───────────┐
                    │  Cualquier otro componente       │
                    │  useSelector(state => ...)       │
                    └─────────────────────────────────┘
```

**Características:**
- ✅ Estado global compartido
- ✅ Accesible desde cualquier componente
- ✅ Redux DevTools
- ✅ Testing más fácil
- ✅ Mejor para apps medianas/grandes

---

## 💻 Código Comparativo

### 1️⃣ CREAR PRODUCTO

#### ANTES (Custom Hook)
```javascript
// useDashboard.js
const handleCrearProducto = async (datos) => {
  if (!datos.categoria) {
    toast.error('Debes seleccionar una categoría')
    return
  }

  setLoading(true)
  const result = await productosService.crear(datos)
  setLoading(false)
  
  if (result.success) {
    toast.success('Producto creado')
    fetchProductos(filtro)
  } else {
    toast.error(result.error)
  }
}

// Dashboard.jsx
const { handleCrearProducto } = useDashboard()
<FormProducto onSubmit={handleCrearProducto} />
```

#### DESPUÉS (Redux Thunk)
```javascript
// productos.slice.js
export const crearProducto = (datos) => async (dispatch, getState) => {
  if (!datos.categoria) {
    toast.error('Debes seleccionar una categoría')
    return
  }

  dispatch(setLoading(true))
  const result = await productosService.crear(datos)
  dispatch(setLoading(false))
  
  if (result.success) {
    toast.success('Producto creado')
    const { filtro } = getState().productos
    dispatch(fetchProductos(filtro))
  } else {
    toast.error(result.error)
  }
}

// Dashboard.jsx
const dispatch = useDispatch()
const handleCrearProducto = (datos) => {
  dispatch(crearProducto(datos))
}
<FormProducto onSubmit={handleCrearProducto} />
```

---

### 2️⃣ LEER ESTADO

#### ANTES (Custom Hook)
```javascript
// Dashboard.jsx
const { 
  productos, 
  loading, 
  categorias 
} = useDashboard()

console.log(productos) // [...]
```

#### DESPUÉS (Redux Selector)
```javascript
// Dashboard.jsx
const { 
  productos, 
  loading, 
  categorias 
} = useSelector(state => state.productos)

console.log(productos) // [...]

// O desde CUALQUIER componente:
// ListaProductos.jsx, FormProducto.jsx, etc.
const { productos } = useSelector(state => state.productos)
```

---

### 3️⃣ EFECTOS INICIALES

#### ANTES (Custom Hook)
```javascript
// useDashboard.js
useEffect(() => {
  const token = localStorage.getItem('token')
  if (!token) {
    dispatch(desloguear())
    return
  }

  fetchProductos('todos')
  fetchPublicos()
  fetchCategorias()
  fetchInformeUso()
}, [])

// Dashboard.jsx
const dashboard = useDashboard() // Auto-ejecuta el effect
```

#### DESPUÉS (Redux Dispatch)
```javascript
// Dashboard.jsx
const dispatch = useDispatch()

useEffect(() => {
  const token = localStorage.getItem('token')
  if (!token) {
    dispatch(desloguear())
    return
  }

  dispatch(fetchProductos('todos'))
  dispatch(fetchPublicos())
  dispatch(fetchCategorias())
  dispatch(fetchInformeUso())
}, [dispatch])
```

---

## 🧪 Testing

### ANTES (Custom Hook)
```javascript
// useDashboard.test.js
import { renderHook, act } from '@testing-library/react-hooks'
import { useDashboard } from './useDashboard'

test('crear producto', async () => {
  const { result } = renderHook(() => useDashboard())
  
  await act(async () => {
    await result.current.handleCrearProducto({ nombre: 'Test' })
  })
  
  expect(result.current.productos).toHaveLength(1)
})
```

### DESPUÉS (Redux Slice)
```javascript
// productos.slice.test.js
import productosReducer, { setProductos, crearProducto } from './productos.slice'
import { configureStore } from '@reduxjs/toolkit'

test('crear producto', async () => {
  const store = configureStore({
    reducer: { productos: productosReducer }
  })
  
  await store.dispatch(crearProducto({ nombre: 'Test' }))
  
  expect(store.getState().productos.productos).toHaveLength(1)
})
```

---

## 📊 Comparación Final

| Aspecto | Custom Hook | Redux Slice |
|---------|-------------|-------------|
| **Estado** | Local al hook | Global (Redux) |
| **Reutilización** | ❌ Solo un componente | ✅ Todos los componentes |
| **DevTools** | ❌ No | ✅ Redux DevTools |
| **Testing** | 🟡 Medio | ✅ Fácil |
| **Complejidad inicial** | ✅ Simple | 🟡 Más setup |
| **Escalabilidad** | ❌ Limitada | ✅ Excelente |
| **Time Travel** | ❌ No | ✅ Sí |
| **Middleware** | ❌ No | ✅ Sí (thunk, saga, etc.) |
| **SSR/Hydration** | ❌ Complicado | ✅ Más fácil |

---

## 🎓 ¿Cuándo usar cada uno?

### ✅ Usa Custom Hooks cuando:
- App pequeña (1-3 componentes)
- Estado solo se usa en un componente
- No necesitas time-travel debugging
- Prototipo rápido

### ✅ Usa Redux Slices cuando:
- App mediana/grande (4+ componentes)
- Estado compartido entre múltiples componentes
- Necesitas debugging avanzado
- Proyecto profesional/en equipo
- App escalable a futuro

---

## 🚀 Migración Realizada

### ✅ Completado:
1. Creado `productos.slice.js` con thunks
2. Actualizado `Dashboard.jsx` para usar Redux
3. Eliminado `useDashboard.js` (ya no necesario)
4. Probado que compile sin errores
5. Documentación completa

### 📈 Resultado:
- ✅ Arquitectura consistente con proyecto "clima"
- ✅ Código más mantenible
- ✅ Estado global accesible
- ✅ Mejor para trabajo en equipo
- ✅ Fácil agregar más funcionalidades

---

## 🎉 Conclusión

La migración de **Custom Hooks** a **Redux Slices con Thunks** permite:
- Mayor escalabilidad
- Mejor organización del código
- Testing más simple
- Debugging avanzado con DevTools
- Patrón consistente con el proyecto "clima"

¡La aplicación ahora sigue las mejores prácticas de Redux Toolkit! 🎊
