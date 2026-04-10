import { useRef, useState, useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence, motion } from "framer-motion";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import { Intro } from "@/components/Intro";
import { MusicPlayer } from "@/components/MusicPlayer";

const MUSIC_URL = "https://cdn.pixabay.com/audio/2022/08/02/audio_884fe92c21.mp3";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [introComplete, setIntroComplete] = useState(false);
  const [audioStarted, setAudioStarted] = useState(false);

  useEffect(() => {
    const audio = new Audio(MUSIC_URL);
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  const handleIntroStart = () => {
    setAudioStarted(true);
  };

  const handleIntroComplete = () => {
    setIntroComplete(true);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {/* Intro overlay — rendered on top of everything */}
        <AnimatePresence>
          {!introComplete && (
            <Intro
              audioRef={audioRef}
              onComplete={handleIntroComplete}
              onStart={handleIntroStart}
            />
          )}
        </AnimatePresence>

        {/* Main app */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: introComplete ? 1 : 0 }}
          transition={{ duration: 1 }}
        >
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
        </motion.div>

        {/* Floating music player — only shown after intro */}
        {introComplete && (
          <MusicPlayer audioRef={audioRef} autoStarted={audioStarted} />
        )}

        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
