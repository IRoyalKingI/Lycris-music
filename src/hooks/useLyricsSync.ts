import { useEffect, useState, useRef, useCallback } from 'react';
import type { LyricLine } from '../services/lyricsApi';

export interface UseLyricsSync {
  currentLyricIndex: number;
  displayedLyrics: LyricLine[];
  setCurrentTime: (time: number) => void;
  progress: number;
}

/**
 * Hook que sincroniza el tiempo actual de reproducción con las líneas de letras
 * Maneja el seguimiento de la línea actual, cálculo de progreso y scroll automático
 */
export function useLyricsSync(
  lyrics: LyricLine[],
  currentTime: number = 0,
  duration: number = 0
): UseLyricsSync {
  const [currentLyricIndex, setCurrentLyricIndex] = useState<number>(-1);
  const [displayedLyrics, setDisplayedLyrics] = useState<LyricLine[]>(lyrics);
  const lyricsRef = useRef<LyricLine[]>(lyrics);

  // Actualizar referencia cuando cambian las letras
  useEffect(() => {
    lyricsRef.current = lyrics;
    setDisplayedLyrics(lyrics);
  }, [lyrics]);

  // Sincronizar tiempo actual con letras
  useEffect(() => {
    if (!lyricsRef.current || lyricsRef.current.length === 0) {
      setCurrentLyricIndex(-1);
      return;
    }

    // Encontrar la línea actual basada en el tiempo
    let newIndex = -1;
    for (let i = lyricsRef.current.length - 1; i >= 0; i--) {
      if (currentTime >= lyricsRef.current[i].time) {
        newIndex = i;
        break;
      }
    }

    setCurrentLyricIndex(newIndex);
  }, [currentTime]);

  // Calcular progreso
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const setCurrentTimeCallback = useCallback((time: number) => {
    // Este callback será usado por componentes padres para actualizar el tiempo
    // La sincronización ocurre automáticamente por el useEffect anterior
  }, []);

  return {
    currentLyricIndex,
    displayedLyrics,
    setCurrentTime: setCurrentTimeCallback,
    progress,
  };
}

/**
 * Hook personalizado para obtener la línea anterior, actual y siguiente
 */
export function useLyricsContext(
  lyrics: LyricLine[],
  currentIndex: number
): {
  previousLines: LyricLine[];
  currentLine: LyricLine | null;
  nextLines: LyricLine[];
} {
  const previousLines = currentIndex > 0 ? lyrics.slice(Math.max(0, currentIndex - 3), currentIndex) : [];

  const currentLine = currentIndex >= 0 && currentIndex < lyrics.length ? lyrics[currentIndex] : null;

  const nextLines = currentIndex >= 0 && currentIndex < lyrics.length ? lyrics.slice(currentIndex + 1, currentIndex + 4) : [];

  return {
    previousLines,
    currentLine,
    nextLines,
  };
}
