import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface AudioVisualizerProps {
  isPlaying: boolean;
  className?: string;
}

export default function AudioVisualizer({ isPlaying, className = '' }: AudioVisualizerProps) {
  const bars = Array.from({ length: 12 }, (_, i) => i);

  const getRandomHeight = () => {
    if (!isPlaying) return '20%';
    return `${Math.random() * 80 + 20}%`;
  };

  return (
    <div className={`flex items-end justify-center gap-2 h-24 ${className}`}>
      {bars.map((_, index) => (
        <motion.div
          key={index}
          animate={
            isPlaying
              ? {
                  height: [
                    '20%',
                    `${Math.random() * 80 + 20}%`,
                    `${Math.random() * 80 + 20}%`,
                    '20%',
                  ],
                }
              : { height: '20%' }
          }
          transition={{
            duration: Math.random() * 0.5 + 0.3,
            repeat: Infinity,
            delay: index * 0.05,
          }}
          className="w-2 bg-gradient-to-t from-purple-500 to-pink-500 rounded-full opacity-80"
          style={{
            minHeight: '20%',
          }}
        />
      ))}
    </div>
  );
}
