import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

function GlitchText({ text, className = '' }: { text: string; className?: string }) {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className={`relative inline-block ${className}`}>
      <span className={isGlitching ? 'animate-glitch' : ''}>{text}</span>
      {isGlitching && (
        <>
          <span className="absolute inset-0 text-neon-cyan opacity-70" style={{ clipPath: 'inset(20% 0 50% 0)', transform: 'translate(-2px, -1px)' }}>{text}</span>
          <span className="absolute inset-0 text-neon-purple opacity-70" style={{ clipPath: 'inset(50% 0 20% 0)', transform: 'translate(2px, 1px)' }}>{text}</span>
        </>
      )}
    </span>
  );
}

function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 50);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay]);

  useEffect(() => {
    const interval = setInterval(() => setShowCursor(p => !p), 530);
    return () => clearInterval(interval);
  }, []);

  return (
    <span>
      {displayed}
      <span className={`text-primary ${showCursor ? 'opacity-100' : 'opacity-0'}`}>_</span>
    </span>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <p className="font-mono text-sm tracking-[0.3em] uppercase text-muted-foreground mb-6">
            <TypewriterText text="// initializing portfolio..." delay={500} />
          </p>
        </motion.div>

        <motion.h1
          className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold leading-none mb-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
        >
          <GlitchText text="nvn" className="text-glow gradient-text" />
          <span className="text-muted-foreground">.</span>
          <GlitchText text="builds" className="text-glow-purple text-secondary" />
        </motion.h1>

        <motion.div
          className="mt-8 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="font-mono text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
            <TypewriterText text="web developer • creative coder • digital architect" delay={2000} />
          </p>
        </motion.div>

        <motion.div
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <a
            href="#projects"
            className="group relative px-8 py-3 border border-primary/50 font-mono text-sm uppercase tracking-widest text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 box-glow"
          >
            <span className="relative z-10">View Projects</span>
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-secondary/50 font-mono text-sm uppercase tracking-widest text-secondary hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 box-glow-purple"
          >
            Hire Me
          </a>
        </motion.div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-5 h-8 border-2 border-primary/30 rounded-full flex justify-center pt-1">
            <div className="w-1 h-2 bg-primary/60 rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
