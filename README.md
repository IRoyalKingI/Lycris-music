# Lycris - Karaoke Music Player

Una aplicación web moderna tipo TikTok/Karaoke desarrollada con **Astro**, **React**, **TypeScript** y **TailwindCSS**. Permite reproducir música y ver letras sincronizadas en tiempo real con animaciones fluidas e interfaz inmersiva.

## 🎵 Características

### 🔍 Búsqueda de Canciones
- Búsqueda por nombre de canción
- Búsqueda por artista
- Resultados dinámicos desde LRCLIB API
- Interfaz moderna y responsiva

### 🎼 Reproductor de Música
- Control de reproducción (Play/Pause)
- Barra de progreso interactiva
- Control de volumen
- Visualización de tiempo actual y duración
- Animaciones reactivas durante la reproducción

### 📝 Letras Sincronizadas
- Obtención de letras desde LRCLIB API
- Sincronización automática con el audio
- Scroll automático de letras
- Resaltado de línea actual
- Efecto glow en texto activo
- Animaciones suaves de transición

### 🎨 Experiencia Visual
- Interfaz tipo TikTok/Spotify (vertical y horizontal)
- Glassmorphism con blur dinámico
- Fondo oscuro moderno con efectos de luz flotantes
- Animaciones suaves con Framer Motion
- Visualizador de audio reactivo
- Responsive design (Mobile First)
- Tipografía grande y legible

### ✨ Efectos Especiales
- Orbs animados de luz flotante
- Blur dinámico de portada del álbum
- Gradientes sutiles
- Transiciones fluidas entre vistas
- Loading states y skeleton loaders
- Animaciones de entrada

## 🛠️ Stack Tecnológico

- **Framework**: Astro 5.0+
- **UI Library**: React 19+
- **Lenguaje**: TypeScript
- **Estilos**: TailwindCSS 4+
- **Animaciones**: Framer Motion
- **API**: LRCLIB (letras sincronizadas)
- **Íconos**: Lucide React
- **HTTP Client**: Axios (preparado para uso)

## 📦 Instalación y Setup

### Requisitos Previos
- Node.js 18+ y npm

### Instalación Paso a Paso

1. **Navega al directorio del proyecto**
   ```bash
   cd lycris-app
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abre tu navegador**
   - Accede a `http://localhost:3000`

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── MusicApp.tsx              # Componente principal
│   ├── SearchBar.tsx             # Barra de búsqueda
│   ├── MusicPlayer.tsx           # Reproductor de audio
│   ├── LyricsViewer.tsx          # Visor de letras sincronizadas
│   ├── SongCard.tsx              # Tarjeta de canción
│   ├── AudioVisualizer.tsx       # Visualizador de audio
│   └── BackgroundEffects.tsx     # Efectos de fondo
├── hooks/
│   └── useLyricsSync.ts          # Hook de sincronización de letras
├── services/
│   └── lyricsApi.ts              # Servicio LRCLIB API
├── layouts/
│   └── Layout.astro              # Layout base de Astro
├── pages/
│   └── index.astro               # Página principal
└── styles/
    └── global.css                # Estilos globales

```

## 🎯 Uso de la Aplicación

### 1. Buscar Canción
- Ingresa el nombre de la canción en "Nombre de la canción..."
- Opcionalmente ingresa el artista
- Haz clic en "Buscar"
- Selecciona el resultado deseado

### 2. Reproducir Música
- La canción se selecciona automáticamente
- Haz clic en el botón Play/Pause
- Usa la barra de progreso para navegar
- Ajusta el volumen con el control deslizante

### 3. Ver Letras
- Si la canción tiene letras sincronizadas, se mostrarán automáticamente
- La letra actual está centrada y destacada
- Usa el botón "Letras" en el footer para cambiar de vista
- Las letras se desplazan automáticamente

### 4. Cambiar Vista
- **Reproductor**: Vista del reproductor con controles
- **Letras**: Vista completa de letras sincronizadas tipo karaoke
- **Buscar**: Buscador de canciones

## 🎨 Personalización

### Colores
Los colores principales están en `src/styles/global.css` y pueden personalizarse:
- Púrpura: `#a855f7` (purple-500)
- Rosa: `#ec4899` (pink-500)

### Fonts
Las fuentes se definen en TailwindCSS. Puedes cambiarlas en `tailwind.config.cjs`.

### Animaciones
Las animaciones usan Framer Motion y pueden ajustarse en los componentes individuales.

## 🚀 Comandos Disponibles

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

## 📝 API LRCLIB

La aplicación usa la API pública gratuita de **LRCLIB**:

- **Endpoint de búsqueda**: `https://lrclib.net/api/search`
- **Endpoint de obtención**: `https://lrclib.net/api/get/{id}`
- **No requiere autenticación**

### Formato LRC
Las letras se recuperan en formato LRC:
```
[00:12.00]Nobody pray for me
[00:15.20]It been that day for me
[00:18.80]Way too many coffins to close
```

## ⚙️ Configuración Avanzada

### Variables de Entorno
Actualmente no se requieren variables de entorno, pero puedes agregar en `.env`:
```
# Ejemplo para integración futura con Spotify
VITE_SPOTIFY_CLIENT_ID=tu_id_aqui
```

### Astro Config
Configuración en `astro.config.mjs`:
- React como integración
- TailwindCSS como plugin de Vite
- TypeScript estricto habilitado

## 🐛 Troubleshooting

### El audio no se reproduce
- LRCLIB proporciona letras pero no URLs de audio
- Para producción, integra con Spotify API, YouTube Music o Apple Music

### Las letras no aparecen
- No todas las canciones tienen letras en LRCLIB
- Intenta con artistas/canciones populares

### Problemas de rendimiento
- Reduce las animaciones en dispositivos más lentos
- Usa React Developer Tools para perfilar

## 🔄 Roadmap Futuro

- [ ] Integración con Spotify API para audio real
- [ ] Historial de reproducción
- [ ] Playlist personalizada
- [ ] Login con redes sociales
- [ ] Share de canciones en redes
- [ ] Modo offline
- [ ] PWA (Progressive Web App)
- [ ] Soporte para Dark/Light theme
- [ ] Multi-idioma

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🙏 Agradecimientos

- [Astro](https://astro.build)
- [React](https://react.dev)
- [TailwindCSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [LRCLIB](https://lrclib.net)
- [Lucide Icons](https://lucide.dev)

## 📧 Soporte

Si encuentras algún problema, por favor abre un issue en el repositorio.

---

**Hecho con ♪ y ❤️**

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
