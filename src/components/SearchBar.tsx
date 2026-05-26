import { useState } from 'react';
import { Search, Loader } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Song } from '../services/lyricsApi';
import { searchSongs } from '../services/lyricsApi';

interface SearchBarProps {
  onSongSelect: (song: Song) => void;
}

export default function SearchBar({ onSongSelect }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [artist, setArtist] = useState('');
  const [results, setResults] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!query.trim()) return;

    setIsLoading(true);
    try {
      const songs = await searchSongs(query, artist || undefined);
      setResults(songs);
      setShowResults(true);
    } catch (error) {
      console.error('Error buscando canciones:', error);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectSong = (song: Song) => {
    onSongSelect(song);
    setShowResults(false);
    setQuery('');
    setArtist('');
  };

  return (
    <div className="relative w-full">
      <form onSubmit={handleSearch} className="w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative"
        >
          <div className="flex gap-3 mb-6">
            {/* Input de canción */}
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-purple-400" />
              </div>
              <input
                type="text"
                placeholder="Nombre de la canción..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all duration-300"
              />
            </div>

            {/* Input de artista */}
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Artista (opcional)..."
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all duration-300"
              />
            </div>

            {/* Botón de búsqueda */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={isLoading}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? <Loader className="w-5 h-5 animate-spin" /> : 'Buscar'}
            </motion.button>
          </div>
        </motion.div>
      </form>

      {/* Resultados de búsqueda */}
      {showResults && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute top-full left-0 right-0 mt-2 bg-black/80 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden z-50 max-h-96 overflow-y-auto"
        >
          {results.length > 0 ? (
            <div className="divide-y divide-white/10">
              {results.map((song) => (
                <motion.button
                  key={song.id}
                  onClick={() => handleSelectSong(song)}
                  whileHover={{ backgroundColor: 'rgba(139, 92, 246, 0.2)' }}
                  className="w-full px-4 py-3 text-left hover:bg-purple-500/20 transition-colors duration-200"
                >
                  <div>
                    <p className="font-semibold text-white">{song.name}</p>
                    <p className="text-sm text-gray-400">{song.artist}</p>
                    <p className="text-xs text-gray-500 mt-1">{song.album}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          ) : !isLoading ? (
            <div className="px-4 py-8 text-center text-gray-400">No se encontraron resultados</div>
          ) : null}
        </motion.div>
      )}
    </div>
  );
}
