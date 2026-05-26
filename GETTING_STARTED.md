# 🚀 Lycris - Guía de Inicio Rápido

¡Bienvenido a Lycris! Una aplicación web moderna para reproducir música con letras sincronizadas.

## ⚡ Inicio Rápido

### Paso 1: Abre la aplicación
El servidor de desarrollo ya está ejecutándose. Abre tu navegador en:
```
http://localhost:4321/
```

### Paso 2: Busca una canción
1. Ingresa el nombre de la canción en el campo "Nombre de la canción..."
2. Opcionalmente ingresa el artista
3. Haz clic en "Buscar"

### Paso 3: Selecciona la canción
- Haz clic en el resultado que desees
- La canción se cargará automáticamente

### Paso 4: Reproduce y disfruta
- Haz clic en Play para reproducir
- Si la canción tiene letras, aparecerán automáticamente
- Las letras se sincronizarán en tiempo real

## 🎵 Canciones Recomendadas para Probar

Aquí hay algunas canciones populares que tienen letras sincronizadas en LRCLIB:

1. **"Blinding Lights" - The Weeknd**
   - Búsqueda rápida: "Blinding Lights" + "The Weeknd"

2. **"Shape of You" - Ed Sheeran**
   - Búsqueda rápida: "Shape of You" + "Ed Sheeran"

3. **"Anti-Hero" - Taylor Swift**
   - Búsqueda rápida: "Anti-Hero" + "Taylor Swift"

4. **"Heat Waves" - Glass Animals**
   - Búsqueda rápida: "Heat Waves" + "Glass Animals"

5. **"Levitating" - Dua Lipa**
   - Búsqueda rápida: "Levitating" + "Dua Lipa"

## 🎨 Características Principales

✨ **Interfaz Moderna**
- Diseño oscuro con gradientes purpura y rosa
- Animaciones fluidas con Framer Motion
- Responsive design (funciona en móvil y escritorio)

🎯 **Letras Sincronizadas**
- Obtiene letras de LRCLIB API
- Sincronización automática en tiempo real
- Scroll automático de letras
- Efecto glow en letra activa

🔍 **Búsqueda Inteligente**
- Busca por nombre de canción
- Busca por artista
- Resultados dinámicos

🎵 **Reproductor Completo**
- Controles Play/Pause
- Barra de progreso
- Control de volumen
- Visualizador de audio reactivo

## 🛠️ Tecnologías Utilizadas

- **Astro**: Framework moderno para aplicaciones web
- **React**: Para componentes interactivos
- **TypeScript**: Seguridad de tipos en JavaScript
- **TailwindCSS**: Estilos modernos y responsive
- **Framer Motion**: Animaciones suaves
- **LRCLIB**: API de letras sincronizadas

## 📝 Notas Importantes

⚠️ **Sobre el Audio**
- LRCLIB proporciona letras pero no URLs de audio
- Para usar con audio real, necesitarías integrar con:
  - Spotify API
  - YouTube Music API
  - Apple Music API
  - Otros servicios de streaming

✅ **Qué Funciona Ahora**
- Búsqueda de canciones ✓
- Obtención de letras sincronizadas ✓
- Visualización de letras tipo karaoke ✓
- Interfaz moderna y animaciones ✓
- Responsive design ✓

🔜 **Próximas Características**
- Integración con Spotify API
- Historial de reproducción
- Playlists personalizadas
- Share en redes sociales

## 💡 Consejos

1. **Experimenta con diferentes canciones** para ver cómo funciona la sincronización
2. **Ajusta el zoom del navegador** si el texto es muy grande o pequeño
3. **Usa el botón "Letras"** en el footer para cambiar entre vistas
4. **En móvil**, la vista de letras tiene un estilo vertical tipo TikTok

## 🐛 Si Encuentras Problemas

### Las letras no aparecen
- No todas las canciones en LRCLIB tienen letras sincronizadas
- Intenta con artistas populares y canciones conocidas
- Verifica que hayas escrito correctamente el nombre

### La aplicación no carga
- Abre la consola del navegador (F12)
- Busca mensajes de error
- Recarga la página (Ctrl + R)

### Otras preguntas
- Revisa el archivo README.md para documentación completa
- Consulta los comentarios en el código para entender la estructura

## 📂 Estructura de Archivos

```
lycris-app/
├── src/
│   ├── components/        # Componentes React
│   ├── hooks/            # Hooks personalizados
│   ├── services/         # Servicios (API LRCLIB)
│   ├── layouts/          # Layouts de Astro
│   ├── pages/            # Páginas Astro
│   └── styles/           # Estilos CSS
├── public/               # Archivos estáticos
└── README.md            # Documentación completa
```

## 🎯 Próximos Pasos

Después de probar la aplicación:

1. **Personaliza los colores** en `src/styles/global.css`
2. **Ajusta las animaciones** en los componentes
3. **Integra una API de audio** para reproducir música real
4. **Agrega nuevas características** como favoritos, historial, etc.

## 📚 Documentación Oficial

- [Astro Docs](https://docs.astro.build)
- [React Docs](https://react.dev)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [LRCLIB API](https://lrclib.net)

---

**¡Disfruta de Lycris! 🎵**

Si tienes preguntas o sugerencias, no dudes en explorar el código y experimentar.
