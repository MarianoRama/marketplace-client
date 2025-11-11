# 📸 Configuración de Imágenes de Productos

## 📁 Estructura de Componentes

Siguiendo el patrón del proyecto clima, hemos organizado los componentes del Dashboard en una carpeta separada:

```
src/components/
├── Dashboard.jsx (componente principal)
└── dashboard/
    ├── FormProducto.jsx (formulario de creación con upload)
    └── ListaProductos.jsx (lista y edición de productos)
```

## 🎨 Funcionalidades Implementadas

### 1. Upload de Imágenes a Cloudinary
- **Ubicación**: `FormProducto.jsx`
- **Método**: Campo opcional en el formulario de creación
- **Opciones**: 
  - Pegar link directo de Cloudinary
  - Subir archivo desde PC (JPG, PNG, WEBP, máx 2MB)

### 2. Imágenes por Defecto según Categoría
- **Ubicación**: `src/utils/imageHelpers.js`
- **Función**: `getDefaultImage(categoriaId, categorias)`
- **Categorías soportadas**:
  - 📱 Electrónica / Tecnología
  - 👕 Ropa / Vestimenta / Moda
  - 🍔 Alimentos / Comida / Bebidas
  - 🏠 Hogar / Muebles / Decoración
  - ⚽ Deportes / Fitness
  - 📚 Libros / Lectura
  - 🧸 Juguetes / Niños / Bebé
  - 💄 Belleza
  - ⚕️ Salud
  - 🎵 Música / Instrumentos
  - 🎨 Arte
  - 🐾 Mascotas
  - 🌱 Jardín
  - 🔧 Herramientas
  - 🚗 Automotriz
  - 📦 Default (si no coincide ninguna)

### 3. Visualización de Imágenes
- **Ubicación**: `ListaProductos.jsx`
- **Comportamiento**:
  - Si tiene imagen: Muestra la imagen de Cloudinary
  - Si no tiene imagen: Muestra imagen por defecto según categoría
  - Si falla la carga: Fallback a imagen por defecto

## ⚙️ Configuración de Cloudinary

### Paso 1: Crear cuenta en Cloudinary
1. Ve a https://cloudinary.com/
2. Crea una cuenta gratuita
3. Anota tu **cloud_name**: `didqbhxbo` (ya configurado)

### Paso 2: Crear Upload Preset
1. Inicia sesión en Cloudinary
2. Ve a **Settings** ⚙️ → **Upload**
3. En **Upload presets**, click **Add upload preset**
4. Configura:
   - **Upload preset name**: Por ejemplo `productos_preset`
   - **Signing Mode**: **Unsigned** ⚠️ MUY IMPORTANTE
   - **Folder**: `productos` (opcional, para organizar)
5. Guarda el preset

### Paso 3: Actualizar el código
Abre `src/components/dashboard/FormProducto.jsx` y busca la línea 38:

```javascript
formData.append('upload_preset', 'XXXXXXXXXXXX') // Configurar tu preset
```

Reemplaza `XXXXXXXXXXXX` con tu preset name:

```javascript
formData.append('upload_preset', 'productos_preset')
```

## 🚀 Uso

### Crear producto con imagen:

**Opción 1: Link directo**
1. Ve al formulario "✨ Crear nuevo producto"
2. Pega el link de Cloudinary en el campo "URL de imagen"
3. Verás un preview automático
4. Completa los demás campos y crea

**Opción 2: Subir archivo**
1. Ve al formulario "✨ Crear nuevo producto"
2. Click en "📤 Subir"
3. Selecciona una imagen (JPG, PNG o WEBP, máx 2MB)
4. Espera a que suba y verás el preview
5. Completa los demás campos y crea

**Sin imagen:**
- Si no agregas imagen, se mostrará una imagen por defecto según la categoría seleccionada
- Cada categoría tiene su propio emoji/color identificativo

### Editar imagen de producto:
1. Click en "✏️ Editar" en el producto
2. Modifica el campo "URL de imagen"
3. Guarda los cambios

## 📋 Validaciones

- **Tipos permitidos**: JPG, PNG, WEBP
- **Tamaño máximo**: 2MB
- **Campo opcional**: No es obligatorio agregar imagen
- **Fallback automático**: Si falla la carga, muestra imagen por defecto

## 🎯 Ventajas de esta arquitectura

✅ **Componentes separados**: Fácil mantenimiento como en clima  
✅ **Reutilizable**: `FormProducto` y `ListaProductos` son independientes  
✅ **Imágenes por defecto**: Experiencia visual completa sin imágenes obligatorias  
✅ **Flexibilidad**: Link directo o upload, tú eliges  
✅ **Validación robusta**: Tipo y tamaño controlados  
✅ **Preview en tiempo real**: Ves la imagen antes de crear  

## 📊 Plan gratuito de Cloudinary

- 25 créditos/mes
- 25 GB almacenamiento
- 25 GB ancho de banda
- Suficiente para desarrollo y proyectos pequeños

## 🔗 Recursos

- [Cloudinary Upload Presets](https://cloudinary.com/documentation/upload_presets)
- [Unsigned Uploads](https://cloudinary.com/documentation/upload_images#unsigned_upload)
- [Image Transformations](https://cloudinary.com/documentation/image_transformations)
