# 🧪 Guía para Probar Token Expirado

## Método 1: Modificar Token Manualmente (⭐ Recomendado)

### Pasos:
1. **Loguéate** en la aplicación normalmente
2. **Abre DevTools** (F12)
3. Ve a **Application** → **Local Storage** → `http://localhost:5173`
4. Busca la key `token`
5. **Modifica el valor**: Agrega caracteres al final o cambia algunos
   ```
   Antes: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2N...
   Después: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2N...XXX
   ```
6. **Recarga la página** (F5) o navega a `/dashboard`

### ✅ Resultado Esperado:
- El backend responde con **401 Unauthorized**
- El interceptor detecta el 401
- Se ejecuta `desloguear()`
- Redirección automática a `/` (login)
- Token eliminado de localStorage

---

## Método 2: Consola del Navegador (Rápido)

### Código para pegar en Console:
```javascript
// Ver token actual
console.log('Token actual:', localStorage.getItem('token'));

// Invalidar el token (agregar basura al final)
const token = localStorage.getItem('token');
localStorage.setItem('token', token + 'INVALID');

// Ahora recarga la página o haz una petición
window.location.reload();
```

---

## Método 3: Código Temporal para Testing

### En `apiInterceptors.js` - Agregar temporalmente:

```javascript
// TEMPORAL: Simular token expirado cada 3ra petición
let requestCount = 0;

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        
        // SOLO PARA TESTING - Eliminar después
        requestCount++;
        if (requestCount === 3) {
            console.log('🧪 TEST: Invalidando token en petición #3');
            config.headers.Authorization = 'Bearer TOKEN_INVALIDO_PARA_TEST';
            requestCount = 0; // Reset
        } else if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);
```

**⚠️ IMPORTANTE:** Eliminar este código después de probar!

---

## Método 4: Verificar en Network Tab

### Pasos:
1. Loguéate normalmente
2. Abre **DevTools** → **Network**
3. Modifica el token en localStorage (Método 1)
4. Haz una acción (filtrar productos, crear producto, etc.)
5. Observa en Network:
   - **Request Headers**: Verás `Authorization: Bearer [TOKEN_INVALIDO]`
   - **Response**: Status `401 Unauthorized`
   - **Console**: No debería haber errores visibles
   - **Navegación**: Automáticamente redirigido a `/`

---

## Método 5: Esperar Expiración Real (Más lento)

Si tu token tiene un tiempo de expiración corto:

1. **Loguéate** y guarda el token
2. **Espera** el tiempo de expiración (ej: 1 hora)
3. **Vuelve a la app** (sin recargar localStorage)
4. Intenta hacer alguna acción

---

## 🔍 Qué Observar al Probar

### ✅ Comportamiento Correcto:
- [ ] No se ve ningún error en la consola del navegador
- [ ] Redirección automática a `/` (login)
- [ ] Token eliminado de localStorage
- [ ] `user` eliminado de localStorage
- [ ] Redux state: `user.logged = false`
- [ ] NO se muestra toast de error (el interceptor maneja silenciosamente)

### ❌ Comportamiento Incorrecto:
- Error en consola sin redirección
- Usuario permanece en dashboard
- Token sigue en localStorage
- Se muestra toast de error al usuario

---

## 🎯 Prueba Completa

```javascript
// 1. Loguéate primero
// 2. Pega esto en la consola:

console.log('=== INICIO TEST TOKEN EXPIRADO ===');
console.log('Token antes:', localStorage.getItem('token'));
console.log('User antes:', localStorage.getItem('user'));
console.log('Redux logged antes:', window.__REDUX_DEVTOOLS_EXTENSION__ ? 'Ver DevTools' : 'N/A');

// Invalidar token
const token = localStorage.getItem('token');
localStorage.setItem('token', token + 'XXX_INVALID');
console.log('✅ Token invalidado. Recargando página...');

// Esperar 2 segundos y recargar
setTimeout(() => {
    window.location.reload();
}, 2000);

// Después de recargar, verifica en consola:
// - localStorage.getItem('token') debería ser null
// - localStorage.getItem('user') debería ser null
// - Deberías estar en la página de login
```

---

## 📝 Checklist de Prueba

Usa esta lista para validar que todo funciona:

1. [ ] **Login exitoso**: Token guardado correctamente
2. [ ] **Modificar token**: Cambiar valor en localStorage
3. [ ] **Interceptor detecta 401**: Ver en Network tab
4. [ ] **Logout automático**: Redux state actualizado
5. [ ] **Redirección a login**: URL cambia a `/`
6. [ ] **localStorage limpio**: Token y user eliminados
7. [ ] **Login nuevamente**: Funciona correctamente
8. [ ] **No errores en consola**: Sin mensajes de error

---

## 💡 Tips Adicionales

- **Redux DevTools**: Observa cómo cambia `user.logged` de `true` a `false`
- **Preservar log**: En DevTools → Console, activa "Preserve log" para no perder mensajes
- **Breakpoints**: Pon un breakpoint en `apiInterceptors.js` línea 33 (donde dice `store.dispatch(desloguear())`)

---

## 🚀 Después de Probar

Recuerda:
1. ✅ Eliminar cualquier código temporal
2. ✅ Hacer commit de los cambios finales
3. ✅ Documentar el comportamiento en el README si es necesario
