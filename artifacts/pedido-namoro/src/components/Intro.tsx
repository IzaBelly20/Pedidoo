import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

// Substitua estes src pelas fotos reais de vocês
const slides = [
  {
    src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1200&auto=format&fit=crop",
    label: "Nosso primeiro momento",
  },
  {
    src: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?q=80&w=1200&auto=format&fit=crop",
    label: "Cada olhar que guardei",
  },
  {
    src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1200&auto=format&fit=crop",
    label: "Ao seu lado é onde quero estar",
  },
  {
    src: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?q=80&w=1200&auto=format&fit=crop",
    label: "Para sempre contigo",
  },
];

const SLIDE_DURATION = 3400; // ms per slide

interface IntroProps {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  onComplete: () => void;
  onStart?: () => void;
}

export function Intro({ audioRef, onComplete, onStart }: IntroProps) {
  const [phase, setPhase] = useState<'idle' | 'slides' | 'outro'>('idle');
  const [currentSlide, setCurrentSlide] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleStart = () => {
    audioRef.current?.play().catch(() => {});
    onStart?.();
    setPhase('slides');
  };

  useEffect(() => {
    if (phase !== 'slides') return;

    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => {
        const next = prev + 1;
        if (next >= slides.length) {
          clearInterval(intervalRef.current!);
          setPhase('outro');
          return prev;
        }
        return next;
      });
    }, SLIDE_DURATION);

    return () => clearInterval(intervalRef.current!);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'outro') return;
    const t = setTimeout(() => onComplete(), 1800);
    return () => clearTimeout(t);
  }, [phase, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black overflow-hidden"
      animate={phase === 'outro' ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 1.6, ease: 'easeInOut' }}
    >
      {/* Slides */}
      <AnimatePresence>
        {phase === 'slides' && (
          <motion.div
            key="slides"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            {slides.map((slide, i) => (
              <AnimatePresence key={i}>
                {currentSlide === i && (
                  <motion.div
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1, ease: 'easeInOut' }}
                  >
                    <img
                      src={slide.src}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-black/40" />

                    {/* Label */}
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                      className="absolute bottom-16 left-0 right-0 text-center"
                    >
                      <p className="text-white/80 font-serif text-lg md:text-2xl italic font-light tracking-wide px-6">
                        {slide.label}
                      </p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            ))}

            {/* Progress dots */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
              {slides.map((_, i) => (
                <motion.div
                  key={i}
                  className="h-[3px] rounded-full bg-white/30 overflow-hidden"
                  style={{ width: 32 }}
                >
                  {currentSlide === i && (
                    <motion.div
                      className="h-full bg-white/80 rounded-full"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: SLIDE_DURATION / 1000, ease: 'linear' }}
                    />
                  )}
                  {currentSlide > i && (
                    <div className="h-full bg-white/80 w-full rounded-full" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Idle state — tap to start */}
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
            {/* Pulsing heart */}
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
