# 📸 Configuración de Cloudinary para Carga de Imágenes

## ¿Qué es Cloudinary?
Cloudinary es un servicio de almacenamiento y gestión de imágenes en la nube. Permite subir, transformar y servir imágenes de forma optimizada.

## 🔧 Configuración del Preset en Cloudinary

### Paso 1: Crear una cuenta en Cloudinary
1. Ve a [https://cloudinary.com/](https://cloudinary.com/)
2. Crea una cuenta gratuita (incluye 25 GB de almacenamiento y 25 GB de ancho de banda mensual)
3. Verifica tu email

### Paso 2: Obtener tus credenciales
1. Ve al Dashboard de Cloudinary
2. Anota tu **Cloud Name** (aparece en el dashboard principal)
3. Ejemplo: `didqbhxbo` (este ya está configurado en el código)

### Paso 3: Crear un Upload Preset (Preset de Carga)
1. En el dashboard, ve a **Settings** (⚙️ en la esquina superior derecha)
2. Selecciona la pestaña **Upload**
3. Baja hasta la sección **Upload presets**
4. Haz clic en **Add upload preset**
5. Configura el preset:
   ```
   Preset name: productos_preset
   Signing Mode: Unsigned (permite subir sin autenticación)
   Folder: productos (opcional, para organizar tus imágenes)
   ```
6. En **Incoming Transformations** (opcional):
   - Quality: Auto
   - Format: Auto
   - Max dimensions: 1920x1920 (para optimizar tamaño)
7. Guarda el preset

### Paso 4: Actualizar el código (Ya está hecho ✅)
El código en `FormProducto.jsx` ya está configurado con:
```javascript
formData.append('upload_preset', 'productos_preset')
formData.append('cloud_name', 'didqbhxbo')
```

Si tu Cloud Name es diferente, actualiza la línea 27 en `FormProducto.jsx`:
```javascript
formData.append('cloud_name', 'TU_CLOUD_NAME_AQUI')
```

## 📋 Características Implementadas

### ✅ Validación de Archivos
- **Formatos permitidos**: JPG, PNG, WEBP
- **Tamaño máximo**: 2 MB
- Validación en el cliente antes de subir

### ✅ Experiencia de Usuario
- Input de archivo tipo "file" estándar (patrón Clima)
- Preview de la imagen después de subirla
- Indicador visual mientras se sube
- Mensajes de error claros
- Opción para quitar la imagen subida
- Imagen por defecto según categoría si no se sube ninguna

### ✅ Flujo de Trabajo
1. Usuario selecciona un archivo desde su computadora
2. Se valida formato y tamaño
3. Se sube automáticamente a Cloudinary
4. Se obtiene la URL de la imagen
5. Se guarda la URL en el producto (no el archivo)
6. Se muestra preview de la imagen subida

## 🔒 Seguridad
- El preset es "unsigned" para simplicidad
- En producción, considera usar un preset "signed" con backend
- Las imágenes son públicas una vez subidas
- Los límites de tamaño previenen abusos

## 🐛 Solución de Problemas

### Error: "Error al subir la imagen"
- Verifica que el preset `productos_preset` exista en tu cuenta
- Confirma que el preset esté en modo "Unsigned"
- Verifica tu Cloud Name

### Error: "Solo se permiten imágenes JPG, PNG o WEBP"
- El archivo no es un formato de imagen válido
- Usa una herramienta de conversión si es necesario

### Error: "La imagen no puede superar los 2MB"
- Comprime la imagen antes de subirla
- Usa herramientas como TinyPNG o compressor.io

## 📚 Recursos Adicionales
- [Documentación de Cloudinary](https://cloudinary.com/documentation)
- [Upload Presets](https://cloudinary.com/documentation/upload_presets)
- [Unsigned Uploads](https://cloudinary.com/documentation/upload_images#unsigned_upload)

## 🎯 Próximos Pasos (Opcional)
1. Configurar transformaciones automáticas (redimensionar, optimizar)
2. Implementar upload firmado con backend para más seguridad
3. Agregar límite de uploads por usuario
4. Implementar eliminación de imágenes antiguas
