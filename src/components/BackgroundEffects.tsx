import { motion } from 'framer-motion';

interface BackgroundEffectsProps {
  albumCover?: string;
}

export default function BackgroundEffects({ albumCover }: BackgroundEffectsProps) {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Fondo base oscuro */}
      <div className="absolute inset-0 bg-black" />

      {/* Gradiente de fondo dinámico */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-pink-900/20" />

      {/* Imagen de fondo con blur si hay portada */}
      {albumCover && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${albumCover})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(60px)',
          }}
        />
      )}

      {/* Orbs animados (círculos de luz flotantes) */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, 100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-20"
      />

      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-20 right-10 w-72 h-72 bg-pink-600 rounded-full mix-blend-screen filter blur-3xl opacity-20"
      />

      {/* Tercera esfera animada */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600 rounded-full mix-blend-screen filter blur-3xl"
      />

      {/* Efecto de líneas de luz */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="url(#gradient1)" strokeWidth="1" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="url(#gradient1)" strokeWidth="1" />
        <circle cx="50%" cy="50%" r="30%" fill="none" stroke="url(#gradient1)" strokeWidth="1" />
      </svg>

      {/* Overlay final para asegurar que el fondo no sea demasiado brillante */}
      <div className="absolute inset-0 bg-black/40" />
    </div>
  );
}
