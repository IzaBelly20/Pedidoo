import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

// Substitua os src pelos seus vídeos reais (coloque em public/ e use "/seu-video.mp4")
// Por enquanto usando vídeos românticos genéricos do Pixabay (CC0)
const videos = [
  {
    src: "https://cdn.pixabay.com/video/2016/09/09/5373-183019153_large.mp4",
    label: "Nosso primeiro momento",
  },
  {
    src: "https://cdn.pixabay.com/video/2020/11/18/58228-481538115_large.mp4",
    label: "Cada olhar que guardei",
  },
  {
    src: "https://cdn.pixabay.com/video/2016/08/13/4635-178170870_large.mp4",
    label: "Para sempre contigo",
  },
];

interface IntroProps {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  onComplete: () => void;
  onStart?: () => void;
}

function VideoSlide({
  video,
  onEnded,
}: {
  video: (typeof videos)[0];
  onEnded: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.play().catch(() => {});
  }, []);

  return (
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: 'easeInOut' }}
    >
      <video
        ref={videoRef}
        src={video.src}
        className="w-full h-full object-cover"
        muted
        playsInline
        onEnded={onEnded}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Label */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className="absolute bottom-20 left-0 right-0 text-center px-6"
      >
        <p className="text-white/85 font-serif text-xl md:text-3xl italic font-light tracking-wide">
          {video.label}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function Intro({ audioRef, onComplete, onStart }: IntroProps) {
  const [phase, setPhase] = useState<'idle' | 'videos' | 'outro'>('idle');
  const [currentVideo, setCurrentVideo] = useState(0);

  const handleStart = () => {
    audioRef.current?.play().catch(() => {});
    onStart?.();
    setPhase('videos');
  };

  const handleVideoEnded = () => {
    const next = currentVideo + 1;
    if (next >= videos.length) {
      setPhase('outro');
    } else {
      setCurrentVideo(next);
    }
  };

  useEffect(() => {
    if (phase !== 'outro') return;
    const t = setTimeout(() => onComplete(), 1600);
    return () => clearTimeout(t);
  }, [phase, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black overflow-hidden"
      animate={phase === 'outro' ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 1.8, ease: 'easeInOut' }}
    >
      {/* Video slides */}
      <AnimatePresence mode="wait">
        {phase === 'videos' && (
          <VideoSlide
            key={currentVideo}
            video={videos[currentVideo]}
            onEnded={handleVideoEnded}
          />
        )}
      </AnimatePresence>

      {/* Progress bar */}
      {phase === 'videos' && (
        <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-10">
          {videos.map((_, i) => (
            <div
              key={i}
              className="h-[3px] w-8 rounded-full overflow-hidden bg-white/20"
            >
              {i < currentVideo && (
                <div className="h-full w-full bg-white/70 rounded-full" />
              )}
              {i === currentVideo && (
                <motion.div
                  className="h-full bg-white/70 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 30, ease: 'linear' }}
                />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Idle — tap to start */}
      <AnimatePresence>
        {phase === 'idle' && (
          <motion.div
            key="idle"
            className="absolute inset-0 flex flex-col items-center justify-center gap-8 bg-black cursor-pointer select-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            onClick={handleStart}
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Heart className="w-14 h-14 fill-rose-400/60 text-rose-400/60" />
            </motion.div>

            <div className="text-center space-y-3">
              <p className="text-white/90 font-serif text-2xl md:text-3xl font-light italic">
                Para você
              </p>
              <motion.p
                className="text-white/50 text-sm font-light tracking-widest uppercase"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                Toque para começar
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
