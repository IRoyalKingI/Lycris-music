import { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Song } from '../services/lyricsApi';

interface MusicPlayerProps {
  song: Song | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onTimeUpdate: (currentTime: number) => void;
  onDurationChange: (duration: number) => void;
  volume: number;
  onVolumeChange: (volume: number) => void;
  currentTime?: number;
  duration?: number;
}

export default function MusicPlayer({
  song,
  isPlaying,
  onPlayPause,
  onTimeUpdate,
  onDurationChange,
  volume,
  onVolumeChange,
  currentTime: propCurrentTime = 0,
  duration: propDuration = 0,
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTime, setCurrentTime] = useState(propCurrentTime);
  const [duration, setDuration] = useState(propDuration);
  const [isSeeking, setIsSeeking] = useState(false);
  const playbackIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastTimeUpdateRef = useRef(0);

  // Sincronizar currentTime cuando cambia desde props
  useEffect(() => {
    if (!isSeeking) {
      setCurrentTime(propCurrentTime);
    }
  }, [propCurrentTime, isSeeking]);

  // Sincronizar duration cuando cambia desde props
  useEffect(() => {
    setDuration(propDuration);
  }, [propDuration]);

  // Simulador de reproducción - avanza el tiempo aunque no haya audio real
  useEffect(() => {
    if (isPlaying && duration > 0) {
      console.log('[SIMULATOR] Starting playback simulator. Duration:', duration);
      playbackIntervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          const newTime = prev + 0.016; // ~60fps
          if (newTime >= duration) {
            // Fin de la canción
            return duration;
          }
          
          // Solo llamar onTimeUpdate cada 100ms para evitar demasiadas actualizaciones
          if (newTime - lastTimeUpdateRef.current > 0.1) {
            lastTimeUpdateRef.current = newTime;
            console.log('[SIMULATOR] Time update:', newTime.toFixed(2), 'seconds');
            onTimeUpdate(newTime);
          }
          
          return newTime;
        });
      }, 16);
    } else {
      if (playbackIntervalRef.current) {
        console.log('[SIMULATOR] Stopping playback simulator');
        clearInterval(playbackIntervalRef.current);
      }
    }

    return () => {
      if (playbackIntervalRef.current) {
        clearInterval(playbackIntervalRef.current);
      }
    };
  }, [isPlaying, duration, onTimeUpdate]);

  // Efecto para reproducir/pausar audio real si existe
  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.play().catch((error) => {
        console.error('Error al reproducir audio:', error);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  // Efecto para cargar nueva canción - SOLO establece duración
  useEffect(() => {
    if (!song) {
      setCurrentTime(0);
      setDuration(0);
      lastTimeUpdateRef.current = 0;
      onDurationChange(0);
      return;
    }

    // Usar duración de Spotify si está disponible
    const songDuration = song.duration || 200; // fallback de 200 segundos (~3:20)
    setDuration(songDuration);
    setCurrentTime(0);
    lastTimeUpdateRef.current = 0;
    onDurationChange(songDuration);
    
    console.log('[PLAYER] Canción cargada:', song.name, 'Duración:', songDuration, 'segundos');

    // Nota: Los preview_url de Spotify tienen restricción CORS,
    // así que usamos simulación de reproducción
    if (audioRef.current) {
      audioRef.current.src = '';
    }
  }, [song, onDurationChange]);

  // Manejo de tiempo actualizado
  const handleTimeUpdate = () => {
    if (!isSeeking && audioRef.current) {
      const time = audioRef.current.currentTime;
      setCurrentTime(time);
      onTimeUpdate(time);
    }
  };

  // Manejo de duración
  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      const dur = audioRef.current.duration;
      setDuration(dur);
      onDurationChange(dur);
    }
  };

  // Manejo de barra de progreso
  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    onTimeUpdate(newTime);

    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  // Formatear tiempo
  const formatTime = (time: number) => {
    if (!isFinite(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // Volumen
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    onVolumeChange(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full space-y-4"
    >
      {/* Información de la canción */}
      <div className="text-center mb-6">
        {song ? (
          <motion.div
            key={song.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              {song.name}
            </h2>
            <p className="text-lg text-gray-400">{song.artist}</p>
            {song.album && <p className="text-sm text-gray-500 mt-1">{song.album}</p>}
          </motion.div>
        ) : (
          <div className="text-gray-400">Selecciona una canción para comenzar</div>
        )}
      </div>

      {/* Barra de progreso */}
      {song && (
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleProgressChange}
            onMouseDown={() => setIsSeeking(true)}
            onMouseUp={() => setIsSeeking(false)}
            onTouchStart={() => setIsSeeking(true)}
            onTouchEnd={() => setIsSeeking(false)}
            className="w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-sm text-gray-400">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      )}

      {/* Controles principales */}
      <div className="flex items-center justify-center gap-4 mb-6">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200"
          disabled={!song}
        >
          <SkipBack className="w-6 h-6 text-white" />
        </motion.button>

        {/* Play/Pause principal */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPlayPause}
          disabled={!song}
          className="p-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-lg hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
        >
          {isPlaying ? (
            <Pause className="w-8 h-8 text-white" fill="white" />
          ) : (
            <Play className="w-8 h-8 text-white ml-1" fill="white" />
          )}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200"
          disabled={!song}
        >
          <SkipForward className="w-6 h-6 text-white" />
        </motion.button>
      </div>

      {/* Control de volumen */}
      <div className="flex items-center gap-4">
        {volume === 0 ? <VolumeX className="w-5 h-5 text-gray-400" /> : <Volume2 className="w-5 h-5 text-gray-400" />}
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          className="flex-1 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg appearance-none cursor-pointer slider"
        />
        <span className="text-sm text-gray-400 w-8">{Math.round(volume * 100)}%</span>
      </div>

      {/* Nota informativa */}
      {song && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          className="text-xs text-center text-gray-500 mt-4 px-2"
        >
          {song.preview_url ? (
            <>✅ Preview disponible de Spotify • Sincronizado con letras de LRCLIB</>
          ) : (
            <>💡 Reproducción simulada • Letras sincronizadas</>
          )}
        </motion.div>
      )}

      {/* Audio element oculto */}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => {
          setCurrentTime(0);
        }}
        crossOrigin="anonymous"
      />
    </motion.div>
  );
}
