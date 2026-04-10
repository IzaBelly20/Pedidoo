import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

// Substitua os src das imagens pelas fotos reais de vocês
const photos = [
  {
    src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=800&auto=format&fit=crop",
    caption: "Um dos meus momentos favoritos com você",
    rotate: "-2deg",
  },
  {
    src: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?q=80&w=800&auto=format&fit=crop",
    caption: "Quando eu olho pra você, o mundo para",
    rotate: "1.5deg",
  },
  {
    src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=800&auto=format&fit=crop",
    caption: "Cada segundo ao seu lado vale mais do que qualquer coisa",
    rotate: "-1deg",
  },
  {
    src: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?q=80&w=800&auto=format&fit=crop",
    caption: "Você é minha pessoa favorita no mundo inteiro",
    rotate: "2deg",
  },
];

function PolaroidPhoto({
  photo,
  index,
}: {
  photo: (typeof photos)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      animate={
        isInView
          ? { opacity: 1, y: 0, rotate: photo.rotate }
          : { opacity: 0, y: 40, rotate: 0 }
      }
      transition={{ duration: 0.9, delay: index * 0.15, ease: 'easeOut' }}
      whileHover={{ scale: 1.04, rotate: '0deg', zIndex: 10 }}
      className="relative bg-white p-3 pb-10 shadow-2xl shadow-black/40 cursor-default"
      style={{ transformOrigin: 'center center' }}
    >
      <div className="overflow-hidden w-full aspect-[4/3]">
        <img
          src={photo.src}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <p className="absolute bottom-2 left-0 right-0 text-center text-[11px] text-gray-500 font-light px-3 italic leading-tight">
        {photo.caption}
      </p>
    </motion.div>
  );
}

interface PhotoGalleryProps {
  onReady: () => void;
}

export function PhotoGallery({ onReady }: PhotoGalleryProps) {
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true, margin: '-80px' });

  const ctaRef = useRef(null);
  const isCtaInView = useInView(ctaRef, { once: true, margin: '-100px' });

  const [pressed, setPressed] = useState(false);

  const handleReady = () => {
    setPressed(true);
    setTimeout(() => onReady(), 600);
  };

  return (
    <section className="py-32 md:py-48 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">

        {/* Title */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <p className="text-secondary-foreground font-light tracking-[0.2em] uppercase text-xs mb-4">
            Nós dois
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-primary-foreground">
            Cada foto guarda um sentimento
          </h2>
          <div className="w-16 h-[1px] bg-primary/40 mx-auto mt-8" />
        </motion.div>

        {/* Polaroid grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-28 items-start">
          {photos.map((photo, index) => (
            <PolaroidPhoto key={index} photo={photo} index={index} />
          ))}
        </div>

        {/* "Preciso te perguntar uma coisa" */}
        <div ref={ctaRef} className="text-center flex flex-col items-center gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isCtaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            <p className="text-2xl md:text-4xl font-serif text-primary-foreground italic leading-relaxed">
              Preciso te perguntar uma coisa...
            </p>
          </motion.div>

          <AnimatePresence>
            {isCtaInView && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="flex flex-col items-center gap-3"
              >
                <p className="text-sm text-muted-foreground font-light tracking-wide">
                  Leia com calma. Respire. Então...
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleReady}
                  disabled={pressed}
                  className={`
                    mt-2 flex items-center gap-3 px-10 py-4 rounded-full font-serif text-xl border transition-all duration-500
                    ${pressed
                      ? 'border-primary/40 text-primary/40 bg-primary/5 cursor-not-allowed'
                      : 'border-secondary-foreground/40 text-secondary-foreground hover:bg-secondary-foreground/10 hover:border-secondary-foreground'
                    }
                  `}
                >
                  <Heart className={`w-5 h-5 transition-all ${pressed ? 'fill-primary/40 text-primary/40' : 'text-secondary-foreground'}`} />
                  {pressed ? 'Preparando...' : 'Aperte quando estiver pronta'}
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
