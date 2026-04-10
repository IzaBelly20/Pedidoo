import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

interface DateEntry {
  date: string;
  title: string;
  description: string;
}

const dates: DateEntry[] = [
  {
    date: "DD/MM/AAAA",
    title: "O nosso primeiro encontro",
    description: "O dia em que tudo começou. Eu não sabia ainda, mas aquele momento ia mudar a minha vida para sempre.",
  },
  {
    date: "DD/MM/AAAA",
    title: "A primeira conversa",
    description: "Horas que passaram voando, palavras que nunca quisemos que acabassem. O começo de tudo.",
  },
  {
    date: "DD/MM/AAAA",
    title: "O primeiro sorriso que guardei",
    description: "Aquele sorriso que eu sabia que queria ver todo dia pelo resto da minha vida.",
  },
  {
    date: "DD/MM/AAAA",
    title: "A nossa primeira saída",
    description: "Nervoso, ansioso, e completamente feliz ao mesmo tempo. Você simplesmente iluminou tudo.",
  },
  {
    date: "DD/MM/AAAA",
    title: "O dia que eu percebi",
    description: "Que estava completamente apaixonado. Que você era tudo que eu precisava.",
  },
];

function getTodayFormatted() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  return `${day}/${month}/${year}`;
}

function DateCard({ entry, index }: { entry: DateEntry; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="relative"
      style={{ zIndex: hovered ? 20 : 1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        animate={hovered ? { scale: 1.18 } : { scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className={`
          relative overflow-hidden rounded-xl border cursor-default select-none shadow-lg
          ${hovered
            ? 'border-primary/60 shadow-primary/25 bg-background'
            : 'border-white/8 bg-card/30 backdrop-blur-sm'
          }
        `}
      >
        {/* Resting state */}
        <motion.div
          animate={{ opacity: hovered ? 0 : 1 }}
          transition={{ duration: 0.15 }}
          className="p-5 md:p-6 flex flex-col items-center text-center gap-3"
        >
          <Heart className="w-4 h-4 mx-auto mb-1 text-muted-foreground/40" />
          <span className="font-serif text-lg md:text-xl font-medium text-muted-foreground">
            {entry.date}
          </span>
        </motion.div>

        {/* Hover overlay — text scales up naturally with the card */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 md:p-5 bg-background/97 backdrop-blur-md rounded-xl"
            >
              <Heart className="w-5 h-5 fill-primary/70 text-primary mb-1" />
              <h3 className="font-serif text-base md:text-lg text-secondary-foreground text-center leading-snug">
                {entry.title}
              </h3>
              <p className="text-sm md:text-sm text-muted-foreground font-light text-center leading-relaxed">
                {entry.description}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

function NewDateCard({ visible }: { visible: boolean }) {
  const [hovered, setHovered] = useState(false);
  const today = getTodayFormatted();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, type: 'spring', stiffness: 200, damping: 20 }}
          className="relative"
          style={{ zIndex: hovered ? 20 : 1 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <motion.div
            animate={hovered ? { scale: 1.18 } : { scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="relative overflow-hidden rounded-xl border border-primary/80 bg-primary/15 backdrop-blur-sm shadow-xl shadow-primary/30 cursor-default select-none"
          >
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-xl bg-primary/10 animate-pulse" />

            {/* Resting state */}
            <motion.div
              animate={{ opacity: hovered ? 0 : 1 }}
              transition={{ duration: 0.15 }}
              className="relative p-5 md:p-6 flex flex-col items-center text-center gap-3"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Heart className="w-5 h-5 fill-primary text-primary mx-auto mb-1" />
              </motion.div>
              <span className="font-serif text-lg md:text-xl font-medium text-primary-foreground">
                {today}
              </span>
            </motion.div>

            {/* Hover overlay */}
            <AnimatePresence>
              {hovered && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 md:p-5 bg-background/97 backdrop-blur-md rounded-xl"
                >
                  <Heart className="w-5 h-5 fill-primary text-primary mb-1" />
                  <h3 className="font-serif text-base md:text-lg text-secondary-foreground text-center leading-snug">
                    O dia em que ela disse sim
                  </h3>
                  <p className="text-sm text-muted-foreground font-light text-center leading-relaxed">
                    O início de tudo o que ainda vamos viver juntos.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Memorial({ accepted }: { accepted: boolean }) {
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true, margin: '-80px' });

  const bannerRef = useRef(null);
  const isBannerInView = useInView(bannerRef, { once: true, margin: '-60px' });

  return (
    <section className="py-32 md:py-40 px-6 relative z-10">
      <div className="max-w-3xl mx-auto">

        {/* Title */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <p className="text-secondary-foreground font-light tracking-[0.2em] uppercase text-xs mb-4">
            A nossa história
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-primary-foreground mb-3">
            Memorial de datas
          </h2>
          <p className="text-sm text-muted-foreground font-light">
            Passe o mouse sobre cada data para reviver o momento
          </p>
          <div className="w-16 h-[1px] bg-primary/40 mx-auto mt-8" />
        </motion.div>

        {/* Grid of dates */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5">
          {dates.map((entry, index) => (
            <DateCard key={index} entry={entry} index={index} />
          ))}
          <NewDateCard visible={accepted} />
        </div>

        {/* Update banner — appears after acceptance */}
        <AnimatePresence>
          {accepted && (
            <motion.div
              ref={bannerRef}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mt-10 text-center"
            >
              <p className="text-muted-foreground text-sm font-light italic">
                Memorial atualizado — uma nova data foi adicionada.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
