'use client';

import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const touchDevice =
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(max-width: 768px)').matches ||
      navigator.maxTouchPoints > 0 ||
      'ontouchstart' in window;
    setIsTouch(touchDevice);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (touchDevice && sectionRef.current) {
            observer.unobserve(sectionRef.current);
          }
        } else if (!touchDevice) {
          setIsVisible(false);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-black scroll-mt-24"
    >
      {/* Film Grain Overlay */}
      <div className="absolute inset-0 z-10 opacity-40 mix-blend-overlay pointer-events-none">
        <div className="grain-animation w-full h-full" />
      </div>

      {/* Cinematic Background with Parallax */}
      <motion.div
        className="absolute inset-0"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black z-10" />
        <img
          src="https://images.unsplash.com/photo-1667907988166-12dd135f8349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBibGFjayUyMHdoaXRlJTIwc3BvdGxpZ2h0JTIwc21va2V8ZW58MXx8fHwxNzcxNTI3NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Cinematic background"
          className="w-full h-full object-cover grayscale"
        />
      </motion.div>

      {/* Light Leak Effect */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-radial from-white/15 to-transparent blur-3xl opacity-40 z-20" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      {/* Hero Content */}
      <div className="relative z-30 h-full flex items-center justify-center px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          {/* Glitch Text Effect */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 1.2, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="relative"
          >
            <h1 className="text-[clamp(2.6rem,11vw,8.5rem)] font-bold leading-[1.02] sm:leading-[0.95] md:leading-[0.9] tracking-tighter text-white mb-8 glitch-text">
              WE DON'T
              <br />
              SHOOT VIDEOS.
              <br />
              <span className="text-transparent stroke-text">WE CREATE</span>
              <br />
              CINEMA.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 font-light tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-10 md:mb-12"
          >
            Film · Art · Legacy
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={
              isVisible
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.8 }
            }
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <button className="group relative w-full sm:w-auto px-8 sm:px-12 py-3 sm:py-4 border-2 border-white text-white uppercase tracking-[0.2em] text-xs sm:text-sm overflow-hidden transition-all duration-500 hover:text-black hover:border-white rounded-lg shadow-lg shadow-white/20 hover:shadow-2xl hover:shadow-white/40 hover:scale-105">
              <a href="#work"><span className="relative z-10 flex items-center justify-center gap-2">Explore Our Work</span></a>
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white to-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </button>
          </motion.div>

          {/* Vertical Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:block"
          >
            <p className="text-white/40 text-xs tracking-[0.5em] uppercase [writing-mode:vertical-lr] rotate-180">
              Shadowcraft Films
            </p>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2"
          >
            <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent animate-pulse" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
