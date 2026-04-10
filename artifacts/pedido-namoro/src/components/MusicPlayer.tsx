import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VolumeX, Volume2 } from 'lucide-react';

interface MusicPlayerProps {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  autoStarted: boolean; // true once intro triggered play
}

export function MusicPlayer({ audioRef, autoStarted }: MusicPlayerProps) {
  const [playing, setPlaying] = useState(false);

  // Sync state when intro auto-starts the audio
  useEffect(() => {
    if (autoStarted) setPlaying(true);
  }, [autoStarted]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().catch(() => {});
      setPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.button
        onClick={toggle}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        className="relative w-12 h-12 rounded-full bg-primary/20 border border-primary/40 backdrop-blur-md flex items-center justify-center shadow-lg shadow-primary/20 hover:bg-primary/30 transition-colors"
        title={playing ? 'Pausar música' : 'Tocar música'}
      >
        {playing && (
          <motion.span
            className="absolute inset-0 rounded-full border border-primary/40"
            animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
        <AnimatePresence mode="wait">
          {playing ? (
            <motion.span
              key="on"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.2 }}
            >
              <Volume2 className="w-5 h-5 text-primary" />
            </motion.span>
          ) : (
            <motion.span
              key="off"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.2 }}
            >
              <VolumeX className="w-5 h-5 text-muted-foreground" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
