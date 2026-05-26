import { motion } from 'framer-motion';
import { Music } from 'lucide-react';
import type { Song } from '../services/lyricsApi';

interface SongCardProps {
  song: Song;
  isSelected?: boolean;
  onClick?: () => void;
}

export default function SongCard({ song, isSelected = false, onClick }: SongCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, translateY: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 ${
        isSelected ? 'ring-2 ring-purple-500 shadow-lg shadow-purple-500/50' : ''
      }`}
    >
      {/* Fondo con blur */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-md" />

      {/* Border gradiente */}
      <div className="absolute inset-0 border border-white/20 rounded-2xl" />

      {/* Contenido */}
      <div className="relative z-10 p-6 space-y-4">
        {/* Ícono de música */}
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <Music className="w-8 h-8 text-white" />
        </div>

        {/* Información */}
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white line-clamp-2">{song.name}</h3>
          <p className="text-sm text-gray-300">{song.artist}</p>
          {song.album && <p className="text-xs text-gray-400">{song.album}</p>}
        </div>

        {/* Badges */}
        <div className="flex gap-2 flex-wrap">
          {song.syncedLyrics && (
            <span className="text-xs px-3 py-1 rounded-full bg-purple-500/30 text-purple-200 border border-purple-500/50">
              Lyrics
            </span>
          )}
          {song.instrumental && (
            <span className="text-xs px-3 py-1 rounded-full bg-blue-500/30 text-blue-200 border border-blue-500/50">
              Instrumental
            </span>
          )}
        </div>

        {/* Estado de selección */}
        {isSelected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-semibold text-purple-300 mt-4"
          >
            ✓ Seleccionada
          </motion.div>
        )}
      </div>

      {/* Efecto de hover - líneas animadas */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100"
        whileHover={{
          opacity: 0.1,
        }}
      />
    </motion.div>
  );
}
