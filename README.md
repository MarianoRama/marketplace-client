# Obligatorio Full Stack 2 - Frontend React

Aplicación React con Redux para gestión de productos, usando axios para comunicación con la API.

## 🚀 Estructura del Proyecto

```
src/
├── api/                      # Capa de servicios con axios
│   ├── api.js               # Configuración base de axios + interceptores
│   ├── authService.js       # Servicios de autenticación (register, login)
│   ├── productosService.js  # CRUD de productos
│   ├── categoriasService.js # Listado de categorías
│   ├── usuariosService.js   # Gestión de usuarios (cambio plan)
│   └── index.js             # Exportación centralizada
├── components/              # Componentes React
│   ├── Login.jsx           # Componente de inicio de sesión
│   ├── Registro.jsx        # Componente de registro
│   ├── Dashboard.jsx       # Panel principal con productos
│   ├── Contenedor.jsx      # Layout principal con header
│   ├── ProtectedRoute.jsx  # HOC para rutas protegidas
│   └── NoEncontrado.jsx    # Página 404
├── features/               # Redux slices
│   └── user.slice.js      # Estado de usuario (logged)
├── store/                 # Configuración de Redux
│   └── store.js          # Store configurado con Redux Toolkit
├── App.jsx               # Configuración de rutas
├── main.jsx             # Punto de entrada
└── styles.css           # Estilos globales
```

## 📦 Dependencias

- **React 19.1.1** - Framework UI
- **React Router 7.1.1** - Enrutamiento
- **Redux Toolkit 2.5.0** - Gestión de estado
- **React Redux 9.2.0** - Integración React-Redux
- **Axios 1.7.9** - Cliente HTTP

## 🛠️ Características

### Configuración de Axios
- Instancia con `baseURL` configurable (`http://localhost:3000`)
- Interceptor que agrega token JWT automáticamente
- Interceptor que maneja errores 401 (redirección a login)

### Servicios API
- **Auth**: `register`, `login`
- **Productos**: `listar`, `listarPublicos`, `crear`, `modificar`, `eliminar`
- **Categorías**: `listar`
- **Usuarios**: `cambioPlan`

### Componentes
- **Login/Registro**: Formularios con validación y mensajes de error
- **Dashboard**: Lista productos, permite crear nuevos
- **Contenedor**: Layout con header y logout
- **ProtectedRoute**: Protección de rutas con Redux

## 🚦 Cómo Ejecutar

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

## 🌐 Servidor de Desarrollo
El servidor está corriendo en: **http://localhost:5173/**

## 🔧 Solución a CORS

El proyecto usa un **proxy de Vite** para evitar errores CORS en desarrollo:

- **Desarrollo**: Las peticiones a `/v1/*` se redirigen automáticamente a `https://obligatorio-fs-five.vercel.app`
- **Producción**: Se usa la URL completa de la API

Esto está configurado en `vite.config.js`:
```javascript
server: {
  proxy: {
    '/v1': {
      target: 'https://obligatorio-fs-five.vercel.app',
      changeOrigin: true,
      secure: true,
    }
  }
}
```

## 📝 Endpoints API

**Base URL**: `https://obligatorio-fs-five.vercel.app`

### Autenticación
- `POST /v1/auth/register` - Registro de usuarios
- `POST /v1/auth/login` - Inicio de sesión

### Productos (requieren autenticación)
- `GET /v1/productos/` - Listar mis productos
- `GET /v1/productos/publicos` - Listar productos públicos (sin auth)
- `POST /v1/productos/` - Crear producto
- `PATCH /v1/productos/:id` - Modificar producto
- `DELETE /v1/productos/:id` - Eliminar producto

### Categorías
- `GET /v1/categorias` - Listar todas las categorías (auth)

### Usuarios
- `PATCH /v1/usuarios/cambio-plan` - Cambiar plan del usuario (auth)
