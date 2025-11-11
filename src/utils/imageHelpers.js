// Función para obtener imagen por defecto según la categoría
export const getDefaultImage = (categoriaId, categorias = []) => {
  const categoria = categorias.find(cat => cat._id === categoriaId)
  const categoriaNombre = categoria?.nombre?.toLowerCase() || ''
  
  // SVGs mejorados para las 4 categorías del sistema
  const defaultImages = {
    // Electrodomesticos - Fondo azul con icono de refrigerador/lavadora
    'electrodomestico': `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Cdefs%3E%3ClinearGradient id='grad1' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%233b82f6;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%232563eb;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='url(%23grad1)' width='400' height='300'/%3E%3Crect x='150' y='60' width='100' height='140' fill='%23fff' opacity='0.2' rx='8'/%3E%3Crect x='160' y='70' width='80' height='50' fill='%23fff' opacity='0.3' rx='4'/%3E%3Crect x='160' y='140' width='80' height='50' fill='%23fff' opacity='0.3' rx='4'/%3E%3Ccircle cx='200' cy='220' r='8' fill='%23fff' opacity='0.4'/%3E%3Ctext fill='%23fff' font-family='Arial,sans-serif' font-size='18' font-weight='bold' x='200' y='260' text-anchor='middle'%3EElectrodomésticos%3C/text%3E%3C/svg%3E`,
    
    // Deporte - Fondo verde deportivo con pelota y equipo
    'deporte': `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Cdefs%3E%3ClinearGradient id='grad2' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%2310b981;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23059669;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='url(%23grad2)' width='400' height='300'/%3E%3Ccircle cx='200' cy='120' r='40' fill='%23fff' opacity='0.3'/%3E%3Cpath d='M 200 80 Q 220 100 200 120 M 200 80 Q 180 100 200 120 M 200 120 Q 220 140 200 160 M 200 120 Q 180 140 200 160' stroke='%23fff' stroke-width='3' fill='none' opacity='0.3'/%3E%3Crect x='160' y='170' width='80' height='8' fill='%23fff' opacity='0.25' rx='4'/%3E%3Crect x='150' y='185' width='100' height='6' fill='%23fff' opacity='0.25' rx='3'/%3E%3Ctext fill='%23fff' font-family='Arial,sans-serif' font-size='18' font-weight='bold' x='200' y='240' text-anchor='middle'%3EDeporte%3C/text%3E%3C/svg%3E`,
    
    // Vehiculos - Fondo gris oscuro con silueta de auto
    'vehiculo': `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Cdefs%3E%3ClinearGradient id='grad3' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%236b7280;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%234b5563;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='url(%23grad3)' width='400' height='300'/%3E%3Cpath d='M 100 140 L 120 120 L 180 120 L 200 100 L 240 100 L 260 120 L 300 120 L 320 140 L 300 140 L 300 160 L 280 170 L 120 170 L 100 160 Z' fill='%23fff' opacity='0.25'/%3E%3Ccircle cx='140' cy='170' r='15' fill='%23fff' opacity='0.4'/%3E%3Ccircle cx='260' cy='170' r='15' fill='%23fff' opacity='0.4'/%3E%3Crect x='150' y='125' width='40' height='25' fill='%23fff' opacity='0.2' rx='2'/%3E%3Crect x='210' y='125' width='40' height='25' fill='%23fff' opacity='0.2' rx='2'/%3E%3Ctext fill='%23fff' font-family='Arial,sans-serif' font-size='18' font-weight='bold' x='200' y='220' text-anchor='middle'%3EVehículos%3C/text%3E%3C/svg%3E`,
    
    // Inmuebles - Fondo naranja/terracota con casa
    'inmueble': `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Cdefs%3E%3ClinearGradient id='grad4' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23f97316;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23ea580c;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='url(%23grad4)' width='400' height='300'/%3E%3Cpath d='M 200 70 L 280 130 L 280 200 L 120 200 L 120 130 Z' fill='%23fff' opacity='0.25'/%3E%3Crect x='160' y='150' width='30' height='50' fill='%23fff' opacity='0.3' rx='2'/%3E%3Crect x='210' y='150' width='30' height='30' fill='%23fff' opacity='0.3' rx='2'/%3E%3Crect x='170' y='90' width='60' height='3' fill='%23fff' opacity='0.2'/%3E%3Crect x='170' y='100' width='60' height='3' fill='%23fff' opacity='0.2'/%3E%3Crect x='170' y='110' width='60' height='3' fill='%23fff' opacity='0.2'/%3E%3Ctext fill='%23fff' font-family='Arial,sans-serif' font-size='18' font-weight='bold' x='200' y='240' text-anchor='middle'%3EInmuebles%3C/text%3E%3C/svg%3E`,
    
    // Default - Para cualquier otra categoría
    'default': `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Cdefs%3E%3ClinearGradient id='grad5' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%239ca3af;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%236b7280;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='url(%23grad5)' width='400' height='300'/%3E%3Crect x='140' y='90' width='120' height='100' fill='%23fff' opacity='0.2' rx='8'/%3E%3Cpath d='M 180 120 L 180 140 L 220 140 L 220 120 M 200 130 L 200 150' stroke='%23fff' stroke-width='4' opacity='0.3'/%3E%3Ctext fill='%23fff' font-family='Arial,sans-serif' font-size='18' font-weight='bold' x='200' y='220' text-anchor='middle'%3EProducto%3C/text%3E%3C/svg%3E`
  }

  // Buscar coincidencia por nombre de categoría
  for (const [key, img] of Object.entries(defaultImages)) {
    if (key !== 'default' && categoriaNombre.includes(key)) {
      return img
    }
  }

  return defaultImages.default
}
