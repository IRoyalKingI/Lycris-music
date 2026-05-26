import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon } from 'lucide-react';
import type { Song, LyricLine } from '../services/lyricsApi';
import { searchAndGetLyrics } from '../services/lyricsApi';
import { useLyricsSync } from '../hooks/useLyricsSync';
import SearchBar from './SearchBar';
import MusicPlayer from './MusicPlayer';
import LyricsViewer from './LyricsViewer';
import AudioVisualizer from './AudioVisualizer';
import BackgroundEffects from './BackgroundEffects';

type AppView = 'search' | 'player' | 'lyrics';

export default function MusicApp() {
  // Estados principales
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [lyrics, setLyrics] = useState<LyricLine[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isLoadingLyrics, setIsLoadingLyrics] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>('search');

  // Hook para sincronizar letras
  const { currentLyricIndex, displayedLyrics } = useLyricsSync(lyrics, currentTime, duration);

  // Cargar letras cuando se selecciona una canción
  useEffect(() => {
    if (!selectedSong) {
      setLyrics([]);
      return;
    }

    const loadLyrics = async () => {
      setIsLoadingLyrics(true);
      try {
        const { lyrics: newLyrics } = await searchAndGetLyrics(selectedSong.name, selectedSong.artist);
        setLyrics(newLyrics);

        // Cambiar a vista de letra si hay letras disponibles
        if (newLyrics.length > 0) {
          setCurrentView('lyrics');
        } else {
          setCurrentView('player');
        }
      } catch (error) {
        console.error('Error cargando letras:', error);
        setLyrics([]);
        setCurrentView('player');
      } finally {
        setIsLoadingLyrics(false);
      }
    };

    loadLyrics();
  }, [selectedSong]);

  // Manejadores
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSongSelect = (song: Song) => {
    setSelectedSong(song);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleTimeUpdate = (newTime: number) => {
    setCurrentTime(newTime);
  };

  const handleDurationChange = (newDuration: number) => {
    setDuration(newDuration);
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
  };

  return (
    <div className="relative min-h-screen w-full bg-black overflow-hidden">
      <BackgroundEffects albumCover={selectedSong?.album} />

      {/* Contenido principal */}
      <div className="relative z-10 w-full min-h-screen flex flex-col">
        {/* Header */}
        <header className="border-b border-white/10 backdrop-blur-md bg-black/30 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-xl font-bold text-white">♪</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Lycris
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4"
            >
              <div className="text-sm text-gray-400 hidden sm:block">
                {selectedSong ? `Reproduciendo: ${selectedSong.name}` : 'Selecciona una canción'}
              </div>
              <button className="p-2 rounded-lg hover:bg-white/10 transition-colors duration-200">
                <Moon className="w-5 h-5 text-gray-400" />
              </button>
            </motion.div>
          </div>
        </header>

        {/* Contenido principal con tabs */}
        <main className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            {currentView === 'lyrics' && displayedLyrics.length > 0 ? (
              <motion.div
                key="lyrics-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <LyricsViewer
                  lyrics={displayedLyrics}
                  currentLyricIndex={currentLyricIndex}
                  currentTime={currentTime}
                  albumCover={selectedSong?.album}
                />
              </motion.div>
            ) : (
              <motion.div
                key="player-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="h-full flex flex-col items-center justify-center px-4"
              >
                <div className="w-full max-w-2xl space-y-8">
                  {/* Visualizador de audio */}
                  <AudioVisualizer isPlaying={isPlaying} className="justify-center" />

                  {/* Reproductor */}
                  <MusicPlayer
                    song={selectedSong}
                    isPlaying={isPlaying}
                    onPlayPause={handlePlayPause}
                    onTimeUpdate={handleTimeUpdate}
                    onDurationChange={handleDurationChange}
                    volume={volume}
                    onVolumeChange={handleVolumeChange}
                    currentTime={currentTime}
                    duration={duration}
                  />

                  {/* Buscador */}
                  <SearchBar onSongSelect={handleSongSelect} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer con controles flotantes */}
        {selectedSong && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="border-t border-white/10 backdrop-blur-md bg-black/30 px-4 md:px-8 py-4"
          >
            <div className="max-w-7xl mx-auto flex items-center gap-4">
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-white mb-2">
                  {selectedSong.name}
                </h4>
                <div className="flex gap-2 flex-wrap">
                  <button
                    onClick={() => setCurrentView('player')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                      currentView === 'player'
                        ? 'bg-purple-500 text-white'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    Reproductor
                  </button>
                  {lyrics.length > 0 && (
                    <button
                      onClick={() => setCurrentView('lyrics')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                        currentView === 'lyrics'
                          ? 'bg-purple-500 text-white'
                          : 'bg-white/10 text-gray-300 hover:bg-white/20'
                      }`}
                    >
                      Letras
                    </button>
                  )}
                  <button
                    onClick={() => setCurrentView('search')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                      currentView === 'search'
                        ? 'bg-purple-500 text-white'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    Buscar
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
