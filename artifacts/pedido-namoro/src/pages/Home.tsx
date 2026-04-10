import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { Proposal } from '@/components/Proposal';
import { Memorial } from '@/components/Memorial';
import { PhotoGallery } from '@/components/PhotoGallery';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 1, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [accepted, setAccepted] = useState(false);
  const [ready, setReady] = useState(false);

  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 1.05]);

  const proposalRef = useRef<HTMLDivElement>(null);

  const handleReady = () => {
    setReady(true);
    setTimeout(() => {
      proposalRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 700);
  };

  return (
    <main className="min-h-screen bg-background overflow-hidden relative selection:bg-primary/30 selection:text-primary-foreground">

      {/* Background ambient elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] animate-float-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-secondary/10 rounded-full blur-[120px] animate-float" />
      </div>

      {/* ─── 1. HERO ─────────────────────────────────────────── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ opacity, scale }}>
          <div className="absolute inset-0 bg-background/60 glow-overlay z-10" />
          <img
            src="/hero.png"
            alt="Romantic scene"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <div className="relative z-10 text-center px-6 mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          >
            <p className="text-secondary-foreground font-light tracking-[0.2em] uppercase text-sm mb-6">
              Para você
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-gradient-rose leading-tight">
              Um momento <br /> no tempo
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-xs text-muted-foreground uppercase tracking-widest font-light">
              Deslize
            </span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-muted-foreground/50 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* ─── 2. TEXTINHOS ────────────────────────────────────── */}
      <section className="py-32 md:py-48 px-6 relative z-10 max-w-4xl mx-auto">
        <FadeIn>
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl md:text-5xl font-serif text-primary-foreground">
                Desde que você chegou...
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
                Tudo mudou. As cores ficaram mais vivas, os dias mais leves, e até o silêncio se tornou
                confortável quando estou ao seu lado.
              </p>
              <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
                Eu nunca acreditei muito em destino, até o momento em que os nossos caminhos se cruzaram.
              </p>
            </div>
            <div className="w-full md:w-1/3 aspect-[3/4] relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
              <img
                src="https://images.unsplash.com/photo-1516589178581-6cd785320962?q=80&w=800&auto=format&fit=crop"
                alt=""
                className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 transition-all duration-1000"
              />
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="py-32 md:py-48 px-6 relative z-10 rose-gradient">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-serif text-primary-foreground mb-8">
              É nos detalhes
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              { title: 'O seu sorriso', body: 'Que ilumina qualquer lugar e faz os meus problemas desaparecerem num instante.' },
              { title: 'A sua voz', body: 'O som que eu quero ouvir no começo de cada manhã e no final de cada dia.' },
              { title: 'O seu abraço', body: 'Onde eu encontrei a minha paz. O único lugar do mundo onde eu realmente quero estar.' },
            ].map((card, i) => (
              <FadeIn key={i} delay={0.2 * (i + 1)}>
                <div className="p-8 rounded-2xl bg-background/40 backdrop-blur-sm border border-white/5 hover:-translate-y-2 transition-transform duration-500">
                  <h3 className="text-xl font-serif text-secondary-foreground mb-4">{card.title}</h3>
                  <p className="text-muted-foreground font-light">{card.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. MEMORIAL DE DATAS ────────────────────────────── */}
      <div id="memorial-section">
        <Memorial accepted={accepted} />
      </div>

      {/* ─── 4. FOTOS + BOTÃO ────────────────────────────────── */}
      <PhotoGallery onReady={handleReady} />

      {/* ─── 5. PEDIDO (aparece após apertar o botão) ────────── */}
      <div ref={proposalRef}>
        <AnimatePresence>
          {ready && (
            <motion.section
              key="proposal"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="py-32 md:py-48 px-6 relative z-10"
            >
              {/* The promise */}
              <div className="max-w-3xl mx-auto text-center mb-24">
                <FadeIn>
                  <p className="text-2xl md:text-4xl font-serif text-primary-foreground leading-relaxed italic">
                    "Eu quero construir uma história com você. Quero segurar a sua mão nas tempestades e
                    celebrar com você em dias de sol."
                  </p>
                  <div className="w-12 h-[1px] bg-secondary-foreground mx-auto mt-12" />
                </FadeIn>
              </div>

              {/* The proposal */}
              <Proposal onAccepted={() => setAccepted(true)} />
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      <div className="h-32" />
    </main>
  );
}
