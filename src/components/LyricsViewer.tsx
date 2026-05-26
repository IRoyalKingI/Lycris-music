import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { LyricLine } from '../services/lyricsApi';
import { useLyricsContext } from '../hooks/useLyricsSync';

interface LyricsViewerProps {
  lyrics: LyricLine[];
  currentLyricIndex: number;
  currentTime: number;
  albumCover?: string;
}

export default function LyricsViewer({
  lyrics,
  currentLyricIndex,
  currentTime,
  albumCover,
}: LyricsViewerProps) {
  const { previousLines, currentLine, nextLines } = useLyricsContext(lyrics, currentLyricIndex);
  const currentLineRef = useRef<HTMLDivElement>(null);

  // Auto-scroll a la línea actual
  useEffect(() => {
    if (currentLineRef.current) {
      currentLineRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [currentLyricIndex]);

  // Si no hay letras, mostrar estado vacío
  if (lyrics.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-96 flex items-center justify-center"
      >
        <div className="text-center">
          <div className="w-32 h-32 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-md border border-white/20 flex items-center justify-center">
            <div className="text-6xl">🎵</div>
          </div>
          <p className="text-gray-400">Selecciona una canción con letras sincronizadas</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative h-screen bg-gradient-to-b from-black via-purple-900/10 to-black overflow-hidden"
    >
      {/* Fondo con blur dinámico */}
      {albumCover && (
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${albumCover})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(40px)',
          }}
        />
      )}

      {/* Overlay gradiente */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />

      {/* Contenedor de letras con scroll */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 md:px-8 overflow-y-auto pb-32 pt-32">
        {/* Líneas anteriores */}
        <div className="space-y-4 mb-8 text-center">
          {previousLines.map((line, index) => (
            <motion.div
              key={`prev-${currentLyricIndex - previousLines.length + index}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.4, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-lg md:text-2xl text-gray-400 font-light"
            >
              {line.text}
            </motion.div>
          ))}
        </div>

        {/* Línea actual - Centro y destacada */}
        {currentLine && (
          <motion.div
            ref={currentLineRef}
            key={`current-${currentLyricIndex}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.4,
              type: 'spring',
              stiffness: 100,
            }}
            className="my-8"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full -z-10 scale-150" />

            <div className="text-center">
              <motion.h2
                key={`current-text-${currentLyricIndex}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent leading-tight"
              >
                {currentLine.text}
              </motion.h2>
            </div>

            {/* Subrayado animado */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5 }}
              className="h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-4 origin-left"
            />
          </motion.div>
        )}

        {/* Líneas siguientes */}
        <div className="space-y-4 mt-8 text-center">
          {nextLines.map((line, index) => (
            <motion.div
              key={`next-${currentLyricIndex + index + 1}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 0.4, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-lg md:text-2xl text-gray-400 font-light"
            >
              {line.text}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Indicador de tiempo en la esquina */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        className="absolute bottom-6 right-6 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg text-sm text-gray-300 z-20"
      >
        {Math.floor(currentTime / 60)}:{Math.floor(currentTime % 60)
          .toString()
          .padStart(2, '0')}
      </motion.div>

      {/* Indicador de progreso inferior */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 z-20" />
    </motion.div>
  );
}
