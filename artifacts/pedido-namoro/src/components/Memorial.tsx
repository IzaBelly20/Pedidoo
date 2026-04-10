import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Heart } from 'lucide-react';

interface DateEntry {
  date: string;
  title: string;
  description: string;
  side: 'left' | 'right';
}

const dates: DateEntry[] = [
  {
    date: "DD/MM/AAAA",
    title: "O nosso primeiro encontro",
    description: "O dia em que tudo começou. Eu não sabia ainda, mas aquele momento ia mudar a minha vida para sempre.",
    side: "left",
  },
  {
    date: "DD/MM/AAAA",
    title: "A primeira conversa",
    description: "Horas que passaram voando, palavras que nunca quisemos que acabassem. O começo de tudo.",
    side: "right",
  },
  {
    date: "DD/MM/AAAA",
    title: "O primeiro sorriso que guardei",
    description: "Aquele sorriso que eu sabia que queria ver todo dia pelo resto da minha vida.",
    side: "left",
  },
  {
    date: "DD/MM/AAAA",
    title: "A nossa primeira saída",
    description: "Nervoso, ansioso, e completamente feliz ao mesmo tempo. Você simplesmente iluminou tudo.",
    side: "right",
  },
  {
    date: "DD/MM/AAAA",
    title: "O dia que eu percebi",
    description: "Que estava completamente apaixonado. Que você era tudo que eu precisava.",
    side: "left",
  },
  {
    date: "Hoje",
    title: "O pedido",
    description: "O dia mais importante. Porque eu quero que todos os próximos momentos especiais sejam nossos.",
    side: "right",
  },
];

function TimelineCard({ entry, index }: { entry: DateEntry; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const isLeft = entry.side === 'left';

  return (
    <div ref={ref} className={`flex items-center gap-0 md:gap-8 w-full ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col`}>
      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? -40 : 40 }}
        transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
        className="flex-1 max-w-sm md:max-w-none w-full"
      >
        <div className="bg-card/40 backdrop-blur-sm border border-white/5 rounded-2xl p-6 md:p-8 shadow-xl hover:-translate-y-1 transition-transform duration-500 group">
          <span className="inline-block text-xs font-light tracking-[0.2em] uppercase text-secondary-foreground mb-3 opacity-70">
            {entry.date}
          </span>
          <h3 className="text-xl md:text-2xl font-serif text-primary-foreground mb-3 group-hover:text-secondary-foreground transition-colors duration-300">
            {entry.title}
          </h3>
          <p className="text-muted-foreground font-light leading-relaxed text-sm md:text-base">
            {entry.description}
          </p>
        </div>
      </motion.div>

      {/* Center dot */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex-shrink-0 z-10 flex items-center justify-center"
      >
        <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center shadow-lg shadow-primary/20">
          <Heart className="w-4 h-4 text-primary fill-primary/60" />
        </div>
      </motion.div>

      {/* Empty space on other side (desktop) */}
      <div className="flex-1 hidden md:block" />
    </div>
  );
}

export function Memorial() {
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true, margin: '-80px' });

  return (
    <section className="py-32 md:py-48 px-6 relative z-10">
      <div className="max-w-3xl mx-auto">
        {/* Title */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center mb-20"
        >
          <p className="text-secondary-foreground font-light tracking-[0.2em] uppercase text-xs mb-4">
            A nossa história
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-primary-foreground">
            Cada momento que nos trouxe até aqui
          </h2>
          <div className="w-16 h-[1px] bg-primary/50 mx-auto mt-8" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line (desktop only) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-primary/20 to-transparent hidden md:block" />

          <div className="flex flex-col gap-12 md:gap-16">
            {dates.map((entry, index) => (
              <TimelineCard key={index} entry={entry} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
