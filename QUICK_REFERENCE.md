# 🚀 Referencia Rápida de Comandos - Lycris

## Comandos Principales

### Desarrollo
```bash
# Iniciar servidor de desarrollo
npm run dev

# Acceso
# http://localhost:4321/
```

### Build y Deploy
```bash
# Crear build de producción
npm run build

# Ver preview del build
npm run preview

# Deploy en Vercel/Netlify
npm run build
# Luego sube la carpeta 'dist/'
```

### Dependencias
```bash
# Instalar todas las dependencias
npm install

# Agregar nueva dependencia
npm install <nombre-paquete>

# Actualizar dependencias
npm update

# Ver packages instalados
npm list
```

---

## 🛠️ Comandos Útiles de Desarrollo

### Limpiar Caché
```bash
# Limpiar carpeta de construcción
rm -r node_modules/.astro
rm -r dist/

# En Windows:
rmdir /s /q node_modules\.astro
rmdir /s /q dist
```

### Verificar Dependencias
```bash
# Ver árbol de dependencias
npm ls

# Auditar vulnerabilidades
npm audit

# Arreglar vulnerabilidades automáticamente
npm audit fix
```

### Cambiar Puerto
```bash
# Usar puerto diferente al 4321
npm run dev -- --port 3000
npm run dev -- --port 5173
```

---

## 📝 Comandos de Astro Específicos

### Ver versión
```bash
npx astro --version
```

### Agregar integraciones
```bash
# Agregar React
npx astro add react

# Agregar TailwindCSS
npx astro add tailwind

# Ver integraciones disponibles
npx astro add --help
```

### Comprobar tipos
```bash
# Verificar tipos de TypeScript
npx astro check
```

---

## 🔧 Configuración

### Variables de Entorno
```bash
# Crear archivo .env en la raíz
# Agregar variables:
VITE_SPOTIFY_CLIENT_ID=tu_id
VITE_SPOTIFY_CLIENT_SECRET=tu_secret

# Usar en código:
# import.meta.env.VITE_SPOTIFY_CLIENT_ID
```

### Astro Config
Ver `astro.config.mjs` para:
- Configuración de integraciones
- Plugins de Vite
- Opciones de build

### Tailwind Config
Ver `tailwind.config.mjs` para:
- Colores personalizados
- Breakpoints
- Extensiones de temas

---

## 📂 Estructura de Carpetas Clave

### Crear Nueva Carpeta de Componentes
```
src/components/    → Componentes React (client-side)
src/layouts/       → Layouts Astro
src/pages/         → Páginas Astro (genera rutas)
src/hooks/         → React hooks personalizados
src/services/      → Servicios y APIs
src/styles/        → Archivos CSS
```

### Crear Nuevo Componente React
```
// src/components/NewComponent.tsx
import { useState } from 'react';

export default function NewComponent() {
  const [count, setCount] = useState(0);
  
  return <div>{count}</div>;
}
```

### Crear Nueva Página
```
// src/pages/about.astro
---
import Layout from '../layouts/Layout.astro';
---

<Layout title="About">
  <h1>About Us</h1>
</Layout>
```

---

## 🎨 Personalizaciones Comunes

### Cambiar Colores Principales
**Archivo**: `src/styles/global.css`
```css
/* Cambiar gradiente principal */
.gradient-text {
  background: linear-gradient(to right, #nueva-color-1, #nueva-color-2);
}
```

### Agregar Nueva Fuente
**En `src/layouts/Layout.astro`**:
```html
<link href="https://fonts.googleapis.com/css2?family=Nueva:wght@400;700&display=swap" rel="stylesheet">
```

**En `tailwind.config.mjs`**:
```javascript
theme: {
  extend: {
    fontFamily: {
      body: ['Nueva', 'sans-serif'],
    }
  }
}
```

### Agregar Animación Personalizada
**En `tailwind.config.mjs`**:
```javascript
keyframes: {
  'mi-animacion': {
    '0%': { opacity: '0' },
    '100%': { opacity: '1' },
  }
},
animation: {
  'mi-animacion': 'mi-animacion 0.5s ease-out',
}
```

---

## 🚨 Debugging

### Console Logs
```typescript
// En navegador: F12 → Console tab
console.log('Debug message');
console.error('Error occurred');
console.warn('Warning here');
```

### DevTools de React
```bash
# Instalar extensión de React en el navegador
# Luego accede: DevTools → Profiler
```

### DevTools de Astro
```
# Ver logs de build: npm run build --verbose
# Ver tipos generados: .astro/types.d.ts
```

---

## 📦 Despliegue

### Vercel (Recomendado)
```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Preview
vercel --prod
```

### Netlify
```bash
# Instalar Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy

# Deploy a producción
netlify deploy --prod
```

### GitHub Pages
```bash
# En astro.config.mjs:
# export default defineConfig({
#   site: 'https://username.github.io',
#   base: '/repo-name',
# });

npm run build
# Subir carpeta 'dist/' a GitHub Pages
```

---

## 🔗 URLs Útiles

### Documentación
- [Astro Docs](https://docs.astro.build)
- [React Docs](https://react.dev)
- [TailwindCSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)

### APIs
- [LRCLIB API](https://lrclib.net)
- [Spotify API](https://developer.spotify.com)

### Herramientas Online
- [Tailwind Play](https://play.tailwindcss.com)
- [Color Picker](https://htmlcolorcodes.com)
- [Icon Search](https://lucide.dev)

---

## 💾 Guardar Cambios en Git

```bash
# Ver estado
git status

# Agregar cambios
git add .

# Commit
git commit -m "Descripción de cambios"

# Push
git push origin main

# Ver historial
git log --oneline
```

---

## 📊 Performance

### Analizar Build
```bash
npm run build -- --analyze
```

### Verificar Tamaño
```bash
# Tamaño final
ls -lh dist/

# En Windows:
dir dist
```

### Optimizar Imágenes
```bash
# En Astro, usar el componente Image
import { Image } from 'astro:assets';
```

---

## 🎯 Checklist Antes de Publicar

- [ ] `npm run build` funciona sin errores
- [ ] `npm run preview` muestra todo correctamente
- [ ] Los componentes se ven bien en móvil
- [ ] Las letras se sincronizan correctamente
- [ ] No hay console errors (F12)
- [ ] Performance es aceptable (< 3s en conexión 4G)
- [ ] SEO está configurado (title, meta descriptions)
- [ ] Favicons están en place

---

## 🆘 Comandos de Emergencia

### Si algo se rompe
```bash
# Limpiar todo y reinstalar
rm -rf node_modules package-lock.json
npm install

# En Windows:
rmdir /s /q node_modules
del package-lock.json
npm install
```

### Restaurar cambios
```bash
# Descartar cambios en archivo
git checkout src/components/MusicApp.tsx

# Descartar todos los cambios
git checkout .
```

---

**¡Usa esta referencia mientras desarrollas! 🚀**
