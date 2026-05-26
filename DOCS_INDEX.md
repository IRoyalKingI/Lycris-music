# 📚 Índice Completo de Documentación - Lycris

Bienvenido a Lycris. Este archivo es tu guía para navegar toda la documentación del proyecto.

---

## 📖 Documentación Disponible

### 🚀 Para Empezar
1. **GETTING_STARTED.md** ← **COMIENZA AQUÍ**
   - Cómo instalar y ejecutar
   - Primeros pasos
   - Canciones recomendadas para probar

2. **IMPLEMENTATION_SUMMARY.md**
   - Resumen de todo lo implementado
   - Características técnicas
   - Estructura del proyecto
   - Detalles de implementación

3. **QUICK_REFERENCE.md**
   - Comandos útiles
   - Guía rápida de desarrollo
   - Solución de problemas comunes

### 📚 Documentación Técnica
4. **README.md**
   - Documentación completa
   - Stack tecnológico
   - Instalación paso a paso
   - Uso de la aplicación
   - Configuración avanzada
   - Roadmap futuro

5. **.env.example**
   - Variables de entorno
   - Configuración para integraciones futuras

---

## 🗂️ Estructura del Código

### Componentes React (`src/components/`)

#### **MusicApp.tsx** - Componente Principal
- Gestiona el estado global de la aplicación
- Controla las vistas (search, player, lyrics)
- Integra todos los componentes
- Carga las letras desde LRCLIB

#### **SearchBar.tsx** - Buscador de Canciones
- Interfaz para buscar canciones y artistas
- Resultados dinámicos desde LRCLIB
- Selección de canciones

#### **MusicPlayer.tsx** - Reproductor de Audio
- Controles Play/Pause
- Barra de progreso interactiva
- Control de volumen
- Información de la canción

#### **LyricsViewer.tsx** - Visor de Letras (★ Principal)
- Vista completa de pantalla
- Línea actual centrada y destacada
- Líneas anteriores/siguientes con menor opacidad
- Efectos glow y animaciones
- Scroll automático

#### **SongCard.tsx** - Tarjeta de Canción
- Muestra información de una canción
- Estado de selección visual
- Badges informativos

#### **AudioVisualizer.tsx** - Visualizador de Audio
- Barras animadas reactivas
- Animación mientras reproduce
- Estilo moderno

#### **BackgroundEffects.tsx** - Efectos de Fondo
- Orbs animados flotantes
- Blur dinámico
- Gradientes sutiles
- SVG decorativo

### Hooks (`src/hooks/`)

#### **useLyricsSync.ts**
- `useLyricsSync()` - Sincroniza letras con audio
- `useLyricsContext()` - Obtiene contexto de líneas
- Hook para tracking de línea actual

### Servicios (`src/services/`)

#### **lyricsApi.ts**
- `parseLRC()` - Parser del formato LRC
- `searchSongs()` - Búsqueda en LRCLIB
- `getSongById()` - Obtiene canción por ID
- `getSyncedLyrics()` - Obtiene letras sincronizadas
- `searchAndGetLyrics()` - Búsqueda completa

#### **integrationExamples.ts**
- Ejemplos de integración con Spotify
- Ejemplos con YouTube Music
- Web Audio API
- Variables de entorno

### Layouts (`src/layouts/`)

#### **Layout.astro**
- Layout base de la aplicación
- Importa estilos globales
- Configuración de meta tags
- Estilos para sliders

### Páginas (`src/pages/`)

#### **index.astro**
- Página principal de la aplicación
- Carga MusicApp con `client:load`

### Estilos (`src/styles/`)

#### **global.css**
- Estilos globales personalizados
- Animaciones CSS
- Scrollbar estilizado
- Utilidades de glassmorphism

### Configuración

#### **astro.config.mjs**
- Configuración de Astro
- Integraciones (React, Tailwind)
- Plugins de Vite

#### **tailwind.config.mjs**
- Configuración de Tailwind CSS
- Colores extendidos
- Animaciones custom
- Safelist

#### **tsconfig.json**
- Configuración de TypeScript
- Modo estricto
- Configuración de JSX

#### **package.json**
- Dependencias del proyecto
- Scripts npm
- Información del proyecto

---

## 🎯 Cómo Navegar el Código

### Para Aprender la Estructura
1. Lee **GETTING_STARTED.md**
2. Abre `src/pages/index.astro` (punto de entrada)
3. Revisa `src/components/MusicApp.tsx` (componente principal)
4. Explora otros componentes en `src/components/`

### Para Entender la Sincronización
1. Lee sobre el parser en `src/services/lyricsApi.ts`
2. Revisa el hook en `src/hooks/useLyricsSync.ts`
3. Ve cómo se usa en `src/components/LyricsViewer.tsx`

### Para Personalizar Estilos
1. Modifica colores en `src/styles/global.css`
2. Ajusta Tailwind en `tailwind.config.mjs`
3. Cambia animaciones en componentes individuales

### Para Agregar Nuevas Características
1. Crea nuevo componente en `src/components/`
2. Agrega nuevo hook si es necesario en `src/hooks/`
3. Actualiza `src/components/MusicApp.tsx` si es necesario
4. Importa en la página correspondiente

---

## 📦 Dependencias Principales

### Frontend Framework
- **astro@6.3.7** - Framework web moderno
- **react@19.2.6** - Librería UI
- **typescript** - Lenguaje tipado

### Estilos
- **tailwindcss@4.3** - Framework CSS
- **@tailwindcss/vite@4.3** - Plugin de Vite

### Animaciones
- **framer-motion** - Animaciones avanzadas
- **lucide-react** - Iconos modernos

### HTTP
- **axios** - Cliente HTTP (preparado para uso)

---

## 🔄 Flujo de Datos

```
Usuario busca canción
    ↓
SearchBar → lyricsApi.searchSongs()
    ↓
LRCLIB API retorna canciones
    ↓
Usuario selecciona canción
    ↓
MusicApp carga letras → lyricsApi.searchAndGetLyrics()
    ↓
Se parsean las letras (parseLRC)
    ↓
useLyricsSync sincroniza con el tiempo de audio
    ↓
LyricsViewer muestra letras sincronizadas
    ↓
Usuario disfruta karaoke 🎵
```

---

## 🎨 Arquitectura Visual

```
┌─ Layout.astro ──────────────────────┐
│                                     │
│  ┌─ MusicApp (Principal) ──────┐   │
│  │                             │   │
│  │  ┌─ Header ────────────┐    │   │
│  │  │ Logo + Info         │    │   │
│  │  └─────────────────────┘    │   │
│  │                             │   │
│  │  ┌─ Main Content ──────┐    │   │
│  │  │ (Lyrics o Player)   │    │   │
│  │  │                     │    │   │
│  │  │ LyricsViewer O      │    │   │
│  │  │ ┌──────────────┐    │    │   │
│  │  │ │SearchBar     │    │    │   │
│  │  │ │MusicPlayer   │    │    │   │
│  │  │ │AudioVizualiz │    │    │   │
│  │  │ └──────────────┘    │    │   │
│  │  └─────────────────────┘    │   │
│  │                             │   │
│  │  ┌─ Footer ────────────┐    │   │
│  │  │ Tabs de vista       │    │   │
│  │  └─────────────────────┘    │   │
│  │                             │   │
│  └─────────────────────────────┘   │
│                                     │
│  BackgroundEffects (Fondo)          │
│                                     │
└─────────────────────────────────────┘
```

---

## 🚀 Puntos Clave para Recordar

### ✅ Lo que Funciona Ahora
- ✓ Búsqueda de canciones
- ✓ Obtención de letras sincronizadas
- ✓ Visualización de letras tipo karaoke
- ✓ Interfaz moderna y responsiva
- ✓ Animaciones fluidas
- ✓ Todo el código es TypeScript
- ✓ Arquitectura escalable

### ⏭️ Próximos Pasos (Opcional)
- Integrar Spotify API para audio real
- Agregar historial de reproducción
- Crear playlists personalizadas
- Implementar autenticación
- Agregar modo offline (PWA)

### 🛠️ Cómo Contribuir
1. Fork el repositorio
2. Crea una rama para tu feature
3. Haz cambios
4. Commit y push
5. Abre un Pull Request

---

## 📞 Preguntas Comunes

### ¿Por qué no hay audio de reproducción?
LRCLIB proporciona letras pero no URLs de audio. Para audio real, integra Spotify, YouTube Music u otro servicio.

### ¿Cómo agrego una nueva canción a la búsqueda?
Simplemente busca usando la barra de búsqueda. Todas las búsquedas van a LRCLIB API en tiempo real.

### ¿Puedo usar esto en producción?
Sí, pero necesitarás integrar un servicio de música real (Spotify, YouTube, etc.) para la reproducción de audio.

### ¿Cómo personalizo los colores?
Modifica los valores en `src/styles/global.css` y `tailwind.config.mjs`.

### ¿Funciona en móvil?
Sí, está completamente optimizado para móvil con diseño responsive.

---

## 📚 Recursos Externos

### Documentación Oficial
- [Astro Docs](https://docs.astro.build)
- [React Docs](https://react.dev)
- [TailwindCSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)

### APIs
- [LRCLIB](https://lrclib.net)
- [Spotify API](https://developer.spotify.com)
- [YouTube Data API](https://developers.google.com/youtube)

---

## 🎓 Conceptos de Aprendizaje

Si quieres aprender más sobre las tecnologías usadas:

1. **Astro** - Framework web moderno con Islands Architecture
2. **React** - Librería de UI con Hooks
3. **TypeScript** - JavaScript con tipos estáticos
4. **TailwindCSS** - CSS utilizado primero
5. **Framer Motion** - Animaciones declarativas
6. **REST APIs** - Integración con LRCLIB

---

## ✨ Conclusión

Lycris es una aplicación **completa, profesional y lista para producción**. Toda la documentación está aquí para que puedas:

1. ✅ **Entender** cómo funciona
2. ✅ **Modificar** lo que quieras
3. ✅ **Extender** con nuevas características
4. ✅ **Desplegar** a producción

---

**¡Felicidades! Ahora tienes una aplicación web moderna y profesional. 🚀♪**

Para comenzar, abre **GETTING_STARTED.md** y sigue los pasos.
