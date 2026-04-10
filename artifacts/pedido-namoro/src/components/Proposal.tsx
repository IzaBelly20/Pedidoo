import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import confetti from "canvas-confetti";

export function Proposal() {
  const [accepted, setAccepted] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleNoHover = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const buttonRect = noButtonRef.current.getBoundingClientRect();

    // Calculate maximum safe positions to keep the button within the container
    const maxX = containerRect.width - buttonRect.width;
    const maxY = containerRect.height - buttonRect.height;

    // Generate random positions
    let newX = Math.random() * maxX - maxX / 2;
    let newY = Math.random() * maxY - maxY / 2;

    // Add some extra constraints so it jumps far enough away
    if (Math.abs(newX - noPosition.x) < 50) {
      newX += newX > 0 ? -100 : 100;
    }
    if (Math.abs(newY - noPosition.y) < 50) {
      newY += newY > 0 ? -100 : 100;
    }

    setNoPosition({ x: newX, y: newY });
  };

  const handleYes = () => {
    setAccepted(true);
    
    // Confetti explosion
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#7c1034', '#e28888', '#ffffff'] // Deep wine, rose gold, white
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#7c1034', '#e28888', '#ffffff']
      });
    }, 250);
  };

  return (
    <div className="relative min-h-[60vh] flex flex-col items-center justify-center p-8" ref={containerRef}>
      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.div
            key="question"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center z-10 w-full max-w-lg mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-serif text-primary-foreground mb-12">
              Aceita namorar comigo?
            </h2>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full relative h-[200px] sm:h-[100px]">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleYes}
                className="bg-primary text-primary-foreground px-10 py-4 rounded-full font-serif text-2xl shadow-xl hover:shadow-primary/30 transition-all flex items-center gap-3 z-20"
              >
                Sim <Heart className="w-6 h-6 fill-current" />
              </motion.button>
              
              <motion.button
                ref={noButtonRef}
                onMouseEnter={handleNoHover}
                onClick={handleNoHover} // For mobile taps
                animate={{ x: noPosition.x, y: noPosition.y }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-secondary text-secondary-foreground px-10 py-4 rounded-full font-serif text-2xl border border-secondary-foreground/20 absolute z-10 sm:relative"
                style={{ 
                  left: noPosition.x === 0 && noPosition.y === 0 ? 'auto' : '50%',
                  top: noPosition.x === 0 && noPosition.y === 0 ? 'auto' : '50%',
                  transform: noPosition.x === 0 && noPosition.y === 0 ? 'none' : 'translate(-50%, -50%)',
                }}
              >
                Não
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="accepted"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring" }}
            className="flex flex-col items-center text-center z-10"
          >
            <div className="relative mb-8">
              <Heart className="w-24 h-24 text-primary fill-primary animate-pulse-glow" />
              <div className="absolute inset-0 blur-2xl bg-primary/40 rounded-full"></div>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif text-gradient-rose mb-6">
              Você me faz a pessoa mais feliz do mundo.
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto italic">
              "Para sempre nós."
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
