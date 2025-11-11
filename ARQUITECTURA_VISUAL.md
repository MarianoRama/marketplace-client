# 🎨 Arquitectura Visual del Proyecto

## 📊 Diagrama General

```
┌─────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                            │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                     COMPONENTES UI                          │   │
│  │                                                             │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │   │
│  │  │   Login      │  │  Registro    │  │  Dashboard   │     │   │
│  │  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘     │   │
│  │         │                 │                  │             │   │
│  │         │                 │                  │             │   │
│  │         └─────────────────┴──────────────────┘             │   │
│  │                           │                                │   │
│  │                           ↓                                │   │
│  │              ┌────────────────────────┐                    │   │
│  │              │  useDispatch()         │                    │   │
│  │              │  useSelector()         │                    │   │
│  │              └────────────┬───────────┘                    │   │
│  └───────────────────────────┼────────────────────────────────┘   │
│                              │                                    │
│  ┌───────────────────────────┼────────────────────────────────┐   │
│  │                  REDUX STORE (Estado Global)               │   │
│  │                           │                                │   │
│  │  ┌────────────────────────┴─────────────────────────────┐  │   │
│  │  │                    SLICES                            │  │   │
│  │  │                                                      │  │   │
│  │  │  ┌─────────────────┐      ┌────────────────────┐   │  │   │
│  │  │  │  user.slice.js  │      │ productos.slice.js │   │  │   │
│  │  │  │                 │      │                    │   │  │   │
│  │  │  │  • isAuth       │      │  • productos[]     │   │  │   │
│  │  │  │  • usuario{}    │      │  • publicos[]      │   │  │   │
│  │  │  │  • token        │      │  • categorias[]    │   │  │   │
│  │  │  │                 │      │  • informe{}       │   │  │   │
│  │  │  │  Actions:       │      │  • loading         │   │  │   │
│  │  │  │  - loguear()    │      │  • filtro          │   │  │   │
│  │  │  │  - desloguear() │      │                    │   │  │   │
│  │  │  │  - setUser()    │      │  Thunks:           │   │  │   │
│  │  │  │                 │      │  - fetchProductos()│   │  │   │
│  │  │  └─────────────────┘      │  - crearProducto() │   │  │   │
│  │  │                           │  - editarProducto()│   │  │   │
│  │  │                           │  - eliminarProd()  │   │  │   │
│  │  │                           │  - fetchPublicos() │   │  │   │
│  │  │                           │  - fetchCategorias│   │  │   │
│  │  │                           │  - fetchInforme()  │   │  │   │
│  │  │                           │  - cambioPlan()    │   │  │   │
│  │  │                           └────────┬───────────┘   │  │   │
│  │  └──────────────────────────────────────┼─────────────┘  │   │
│  └───────────────────────────────────────┼─────────────────┘   │
│                                          │                     │
│  ┌───────────────────────────────────────┼─────────────────┐   │
│  │                   API LAYER           │                 │   │
│  │                                       ↓                 │   │
│  │  ┌──────────────────────────────────────────────────┐  │   │
│  │  │              Servicios API                       │  │   │
│  │  │                                                  │  │   │
│  │  │  • productosService.js                          │  │   │
│  │  │    - listar(filtro)                             │  │   │
│  │  │    - listarPublicos()                           │  │   │
│  │  │    - crear(datos)                               │  │   │
│  │  │    - modificar(id, datos)                       │  │   │
│  │  │    - eliminar(id)                               │  │   │
│  │  │                                                  │  │   │
│  │  │  • usuariosService.js                           │  │   │
│  │  │    - login(datos)                               │  │   │
│  │  │    - registro(datos)                            │  │   │
│  │  │    - obtenerInformeUso()                        │  │   │
│  │  │    - cambioPlan()                               │  │   │
│  │  │                                                  │  │   │
│  │  │  • categoriasService.js                         │  │   │
│  │  │    - listar()                                   │  │   │
│  │  │                                                  │  │   │
│  │  └───────────────────────┬──────────────────────────┘  │   │
│  └────────────────────────────┼──────────────────────────┘   │
│                               │                              │
│                               ↓                              │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              AXIOS INTERCEPTOR                      │    │
│  │  • Agrega token a headers                          │    │
│  │  • Maneja errores 401 → logout automático          │    │
│  │  • Redirige a login si no autorizado               │    │
│  └────────────────────────┬────────────────────────────┘    │
└────────────────────────────┼──────────────────────────────────┘
                             │
                             ↓
┌────────────────────────────────────────────────────────────────┐
│                      BACKEND (API REST)                        │
│                                                                │
│  Endpoints:                                                    │
│  • POST   /api/usuarios/login                                 │
│  • POST   /api/usuarios/register                              │
│  • GET    /api/usuarios/informe                               │
│  • POST   /api/usuarios/cambio-plan                           │
│  • GET    /api/productos                                      │
│  • GET    /api/productos/publicos                             │
│  • POST   /api/productos                                      │
│  • PUT    /api/productos/:id                                  │
│  • DELETE /api/productos/:id                                  │
│  • GET    /api/categorias                                     │
└────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Flujo de Datos Detallado

### 1️⃣ Crear Producto

```
┌─────────────────────────────────────────────────────────────┐
│  Usuario llena formulario en Dashboard                     │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  FormProducto.jsx                                           │
│  onSubmit={(datos) => dispatch(crearProducto(datos))}      │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  productos.slice.js → crearProducto (Thunk)                 │
│                                                             │
│  1. dispatch(setLoading(true))                             │
│  2. const result = await productosService.crear(datos)     │
│  3. dispatch(setLoading(false))                            │
│  4. if (success): toast.success() + fetchProductos()       │
│  5. if (error): toast.error()                              │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  productosService.js                                        │
│  → api.post('/api/productos', datos)                       │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  Axios Interceptor                                          │
│  • Agrega Authorization: Bearer <token>                    │
│  • Envía request al backend                                │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  Backend API → POST /api/productos                         │
│  • Valida token                                            │
│  • Guarda en BD                                            │
│  • Retorna producto creado                                 │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  productos.slice.js                                         │
│  • dispatch(setProductos([...nuevos]))                     │
│  • Estado actualizado                                      │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  Dashboard.jsx                                              │
│  • useSelector detecta cambio                              │
│  • Re-renderiza con nuevos productos                       │
│  • Usuario ve el producto creado en la lista               │
└─────────────────────────────────────────────────────────────┘
```

---

### 2️⃣ Login de Usuario

```
┌─────────────────────────────────────────────────────────────┐
│  Usuario ingresa email y contraseña                        │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  Login.jsx                                                  │
│  • Valida con Joi schema                                   │
│  • const result = await usuariosService.login(datos)       │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  usuariosService.js → api.post('/api/usuarios/login')      │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  Backend verifica credenciales                             │
│  • Retorna { token, usuario }                              │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  Login.jsx                                                  │
│  if (result.success):                                       │
│    1. dispatch(loguear({ usuario, token }))                │
│    2. localStorage.setItem('token', token)                 │
│    3. navigate('/dashboard')                               │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  user.slice.js                                              │
│  • state.isAuth = true                                     │
│  • state.usuario = usuario                                 │
│  • state.token = token                                     │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  Dashboard carga con usuario autenticado                   │
└─────────────────────────────────────────────────────────────┘
```

---

### 3️⃣ Error 401 (Token Inválido)

```
┌─────────────────────────────────────────────────────────────┐
│  Usuario intenta acceder a recurso protegido               │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  productosService.listar() → api.get('/api/productos')     │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  Backend responde: 401 Unauthorized                        │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  Axios Interceptor (api.js)                                │
│  • Detecta error.response.status === 401                   │
│  • dispatch(desloguear())                                  │
│  • window.location.href = '/'                              │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  user.slice.js → desloguear()                              │
│  • state.isAuth = false                                    │
│  • state.usuario = null                                    │
│  • state.token = null                                      │
│  • localStorage.clear()                                    │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│  Usuario redirigido a Login                                │
└─────────────────────────────────────────────────────────────┘
```

---

## 🏢 Estructura de Componentes

```
src/components/
│
├── App.jsx                          ← Root component
│   ├── <ToastContainer />          ← Notificaciones
│   ├── <Contenedor />              ← Layout con header
│   └── <Routes>
│       ├── / → Login
│       ├── /registro → Registro
│       └── /dashboard → Dashboard (Protected)
│
├── Contenedor.jsx                   ← Header con navegación
│   ├── Logo + Título
│   ├── Selector de idioma
│   └── Botón logout (si autenticado)
│
├── Login.jsx                        ← Formulario de login
│   ├── Validación Joi
│   ├── useDispatch(loguear)
│   └── Toast notifications
│
├── Registro.jsx                     ← Formulario de registro
│   ├── Validación Joi
│   └── Toast notifications
│
└── Dashboard.jsx                    ← Panel principal
    │
    ├── useSelector(state.productos) ← Lee estado Redux
    ├── useDispatch()                ← Dispara thunks
    │
    ├── <DashboardHeader />          ← Info del plan + cambio plan
    │   ├── Muestra informe
    │   └── Botón cambiar plan
    │
    ├── <FormProducto />             ← Crear producto
    │   ├── Inputs: nombre, descripción, precio, categoría
    │   ├── Upload imagen (Cloudinary)
    │   ├── Preview imagen
    │   └── dispatch(crearProducto)
    │
    ├── <FiltrosProductos />         ← Filtros temporales
    │   ├── Botones: Todos, Hoy, Última semana, Último mes
    │   └── dispatch(fetchProductos(filtro))
    │
    ├── <InformeUso />              ← Toggle informe
    │   └── dispatch(toggleInforme)
    │
    ├── <ListaProductos />          ← Tabla de productos
    │   ├── Por cada producto:
    │   │   ├── Imagen (o default)
    │   │   ├── Nombre, descripción, precio, categoría
    │   │   ├── Botón editar → dispatch(editarProducto)
    │   │   └── Botón eliminar → dispatch(eliminarProducto)
    │
    ├── <GraficaProductosCategoria /> ← Chart.js
    │   └── Productos por categoría
    │
    ├── <GraficaProductosPrecio />   ← Chart.js
    │   └── Distribución de precios
    │
    └── <ProductosPublicos />        ← Productos de otros usuarios
        ├── Lista de productos públicos
        └── Botón refresh → dispatch(fetchPublicos)
```

---

## 🗄️ Redux Store Structure

```javascript
{
  user: {
    isAuth: true,
    usuario: {
      _id: "123",
      nombre: "Juan Pérez",
      email: "juan@example.com",
      plan: "premium"
    },
    token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  
  productos: {
    productos: [
      {
        _id: "1",
        nombre: "Laptop Dell",
        descripcion: "16GB RAM, 512GB SSD",
        precio: 1200,
        imagen: "https://res.cloudinary.com/...",
        categoria: "674e5b8c8f9a1234567890ab",
        fechaCreacion: "2025-11-10T10:00:00Z"
      },
      // ... más productos
    ],
    
    publicos: [
      // Productos de otros usuarios
    ],
    
    categorias: [
      {
        _id: "674e5b8c8f9a1234567890ab",
        nombre: "Electrodomesticos"
      },
      {
        _id: "674e5b8c8f9a1234567890ac",
        nombre: "Deporte"
      },
      // ...
    ],
    
    informe: {
      plan: "premium",
      productosCreados: 5,
      limiteProductos: 100,
      porcentajeUso: 5
    },
    
    loading: false,
    loadingPublicos: false,
    filtro: "todos",
    totalProductos: 5
  }
}
```

---

## 🔐 Seguridad

```
┌─────────────────────────────────────────────────────────────┐
│                    PROTECCIONES                             │
└─────────────────────────────────────────────────────────────┘

1. Autenticación JWT
   • Token almacenado en localStorage
   • Token enviado en headers: Authorization: Bearer <token>
   • Backend valida token en cada request

2. Protected Routes
   • <ProtectedRoute> verifica isAuth antes de renderizar
   • Si no autenticado → Redirige a /login

3. Axios Interceptor
   • Error 401 → Logout automático
   • Limpia localStorage
   • Redirige a login

4. Validación Frontend (Joi)
   • Login: email + password requeridos
   • Registro: nombre, email, password
   • Productos: nombre, precio, categoría requeridos

5. Validación Backend
   • Esquemas de validación en servidor
   • Sanitización de inputs
   • Rate limiting
```

---

## 📦 Dependencias Principales

```json
{
  "dependencies": {
    "react": "^19.1.1",
    "react-redux": "^9.x",
    "@reduxjs/toolkit": "^2.x",
    "axios": "^1.x",
    "react-toastify": "^9.x",
    "joi": "^18.0.1",
    "react-i18next": "^15.x",
    "i18next": "^24.x",
    "chart.js": "^4.x",
    "react-chartjs-2": "^5.x",
    "react-router-dom": "^7.x"
  }
}
```

---

## 🎯 Conclusión

Esta arquitectura sigue el patrón **Redux Toolkit** moderno con:
- ✅ Estado global centralizado
- ✅ Thunks para lógica asíncrona
- ✅ Separación clara de responsabilidades
- ✅ Componentes reutilizables
- ✅ Manejo robusto de errores
- ✅ Notificaciones con toast
- ✅ Validación en múltiples capas
- ✅ Seguridad con JWT + interceptores

¡Proyecto listo para producción! 🚀
