import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Proposal } from '@/components/Proposal';
import { Memorial } from '@/components/Memorial';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 1, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [accepted, setAccepted] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 1.05]);

  return (
    <main className="min-h-screen bg-background overflow-hidden relative selection:bg-primary/30 selection:text-primary-foreground">

      {/* Background ambient elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] animate-float-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-secondary/10 rounded-full blur-[120px] animate-float"></div>
      </div>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 z-0"
          style={{ opacity, scale }}
        >
          <div className="absolute inset-0 bg-background/60 glow-overlay z-10"></div>
          <img
            src="/hero.png"
            alt="Romantic night sky"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <div className="relative z-10 text-center px-6 mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          >
            <p className="text-secondary-foreground font-light tracking-[0.2em] uppercase text-sm mb-6">Para você</p>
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
            <span className="text-xs text-muted-foreground uppercase tracking-widest font-light">Deslize</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-muted-foreground/50 to-transparent"></div>
          </motion.div>
        </div>
      </section>

      {/* Chapter 1: Time */}
      <section className="py-32 md:py-48 px-6 relative z-10 max-w-4xl mx-auto">
        <FadeIn>
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl md:text-5xl font-serif text-primary-foreground">
                Desde que você chegou...
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
                Tudo mudou. As cores ficaram mais vivas, os dias mais leves, e até o silêncio se tornou confortável quando estou ao seu lado.
              </p>
              <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
                Eu nunca acreditei muito em destino, até o momento em que os nossos caminhos se cruzaram.
              </p>
            </div>
            <div className="w-full md:w-1/3 aspect-[3/4] relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10"></div>
              <img src="https://images.unsplash.com/photo-1516589178581-6cd785320962?q=80&w=800&auto=format&fit=crop" alt="Coffee cups" className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 transition-all duration-1000" />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Chapter 2: Feelings */}
      <section className="py-32 md:py-48 px-6 relative z-10 rose-gradient">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-serif text-primary-foreground mb-8">
              É nos detalhes
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <FadeIn delay={0.2}>
              <div className="p-8 rounded-2xl bg-background/40 backdrop-blur-sm border border-white/5 hover:-translate-y-2 transition-transform duration-500">
                <h3 className="text-xl font-serif text-secondary-foreground mb-4">O seu sorriso</h3>
                <p className="text-muted-foreground font-light">Que ilumina qualquer lugar e faz os meus problemas desaparecerem num instante.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.4}>
              <div className="p-8 rounded-2xl bg-background/40 backdrop-blur-sm border border-white/5 hover:-translate-y-2 transition-transform duration-500">
                <h3 className="text-xl font-serif text-secondary-foreground mb-4">A sua voz</h3>
                <p className="text-muted-foreground font-light">O som que eu quero ouvir no começo de cada manhã e no final de cada dia.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.6}>
              <div className="p-8 rounded-2xl bg-background/40 backdrop-blur-sm border border-white/5 hover:-translate-y-2 transition-transform duration-500">
                <h3 className="text-xl font-serif text-secondary-foreground mb-4">O seu abraço</h3>
                <p className="text-muted-foreground font-light">Onde eu encontrei a minha paz. O único lugar do mundo onde eu realmente quero estar.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Memorial de Datas */}
      <div id="memorial-section">
        <Memorial accepted={accepted} />
      </div>

      {/* Chapter 3: The Promise */}
      <section className="py-32 md:py-48 px-6 relative z-10 max-w-3xl mx-auto text-center">
        <FadeIn>
          <div className="space-y-8">
            <p className="text-2xl md:text-4xl font-serif text-primary-foreground leading-relaxed italic">
              "Eu quero construir uma história com você. Quero segurar a sua mão nas tempestades e celebrar com você em dias de sol."
            </p>
            <div className="w-12 h-[1px] bg-secondary-foreground mx-auto mt-12"></div>
          </div>
        </FadeIn>
      </section>

      {/* Chapter 4: The Question */}
      <section className="py-32 md:py-48 px-6 relative z-10">
        <Proposal onAccepted={() => setAccepted(true)} />
      </section>

      {/* Footer spacing */}
      <div className="h-32"></div>
    </main>
  );
}
