# Guía de Incrustación - Package Tracker

## 📦 Cómo usar la aplicación con parámetros URL

### URLs compatibles:

1. **Página principal**: `http://localhost:3000/`
2. **Con código de seguimiento**: `http://localhost:3000/?track=TRK123456789`
3. **Página de tracking**: `http://localhost:3000/track?track=TRK123456789`

### Parámetros disponibles:

- `track`: Código de seguimiento del paquete (obligatorio para búsqueda automática)

### Ejemplos de uso:

```
# Buscar paquete específico
http://localhost:3000/?track=TRK123456789

# Paquete entregado
http://localhost:3000/?track=PKG987654321

# Paquete en reparto
http://localhost:3000/?track=SHP555444333

# Paquete pendiente
http://localhost:3000/?track=DEL111222333
```

## 🌐 Incrustación en otras webs

### Usando iframe:

```html
<!-- Iframe básico -->
<iframe 
  src="http://localhost:3000/track?track=TRK123456789"
  width="100%" 
  height="600"
  frameborder="0"
  style="border-radius: 8px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);"
></iframe>

<!-- Iframe responsivo -->
<div style="position: relative; width: 100%; height: 0; padding-bottom: 75%;">
  <iframe 
    src="http://localhost:3000/track?track=TRK123456789"
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none; border-radius: 8px;"
  ></iframe>
</div>
```

### Características del modo embed:

✅ **Automático**: Detecta cuando está en iframe
✅ **Optimizado**: Oculta footer y ajusta espaciado
✅ **Responsivo**: Se adapta a diferentes tamaños
✅ **Búsqueda directa**: Muestra resultado inmediatamente con parámetro URL
✅ **Sin scroll horizontal**: Optimizado para contenedores pequeños

### Integración con JavaScript:

```javascript
// Crear iframe dinámicamente
function embedPackageTracker(trackingCode, containerId) {
  const container = document.getElementById(containerId);
  const iframe = document.createElement('iframe');
  
  iframe.src = `http://localhost:3000/track?track=${trackingCode}`;
  iframe.width = '100%';
  iframe.height = '600';
  iframe.frameBorder = '0';
  iframe.style.borderRadius = '8px';
  iframe.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
  
  container.appendChild(iframe);
}

// Uso
embedPackageTracker('TRK123456789', 'tracking-container');
```

### Integración con React:

```jsx
import React from 'react';

const PackageTracker = ({ trackingCode, height = 600 }) => {
  const src = `http://localhost:3000/track?track=${trackingCode}`;
  
  return (
    <iframe
      src={src}
      width="100%"
      height={height}
      frameBorder="0"
      style={{
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        border: 'none'
      }}
      title={`Seguimiento del paquete ${trackingCode}`}
    />
  );
};

export default PackageTracker;
```

## 🎨 Personalización para embed

### CSS personalizado para el contenedor:

```css
.package-tracker-embed {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  background: white;
}

.package-tracker-embed iframe {
  width: 100%;
  height: 600px;
  border: none;
  display: block;
}

/* Responsivo */
@media (max-width: 768px) {
  .package-tracker-embed {
    margin: 1rem;
    border-radius: 8px;
  }
  
  .package-tracker-embed iframe {
    height: 500px;
  }
}
```

## 📱 Optimizaciones móviles

La aplicación incluye optimizaciones específicas para dispositivos móviles cuando está incrustada:

- **Padding reducido**: Menos espaciado en pantallas pequeñas
- **Tipografía adaptativa**: Tamaños de fuente optimizados
- **Navegación simplificada**: Interfaz más compacta
- **Carga rápida**: Componentes optimizados para iframe

## 🔧 Configuración de producción

Para usar en producción, reemplaza `http://localhost:3000` con tu dominio:

```javascript
const TRACKER_BASE_URL = 'https://tu-dominio.com';
const trackingUrl = `${TRACKER_BASE_URL}/track?track=${trackingCode}`;
```

## 📋 Códigos de seguimiento de prueba

- `TRK123456789` - Paquete en tránsito (75%)
- `PKG987654321` - Paquete entregado (100%)
- `SHP555444333` - Paquete en reparto (90%)
- `DEL111222333` - Paquete pendiente (25%)

## 🚀 Características técnicas

- **Framework**: Next.js 15 con TypeScript
- **Estilos**: Tailwind CSS + shadcn/ui
- **Animaciones**: Framer Motion
- **Detección de iframe**: Automática
- **Parámetros URL**: useSearchParams de Next.js
- **Responsivo**: Mobile-first design
- **Accesibilidad**: WCAG 2.1 compatible