'use client';

import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Instagram, Linkedin } from 'lucide-react';

export function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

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
      id="contact"
      ref={sectionRef}
      className="relative bg-gradient-to-b from-black via-black/95 to-black pt-0 pb-12 md:pb-16 px-4 sm:px-6 overflow-hidden"
    >
      {/* Dramatic Light Leaks */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-2/3 bg-gradient-radial from-white/10 to-transparent blur-3xl opacity-40" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-white/3 rounded-full blur-3xl" />

      <div className="w-full max-w-none mx-auto relative z-10 px-4 sm:px-8 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Final Frame Header */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-left"
          >
            <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.9] tracking-tighter text-white mb-6 uppercase">
              LET'S CREATE
              <br />
              <span className="text-white/40">SOMETHING</span>
              <br />
              MEANINGFUL
            </h2>
          </motion.div>

          {/* Contact Information - Minimalist Style */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-12 items-end md:items-start text-right md:text-left w-full mt-8 md:mt-0"
          >
            {/* Email Section */}
            <div className="group relative">
              <div className="flex flex-col gap-2 items-end md:items-start">
                <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase font-bold">
                  Email Inquiry
                </p>
                <a
                  href="mailto:Nitin@shadowcraftfilms.com"
                  className="text-xl sm:text-2xl md:text-3xl text-white font-light hover:text-white/50 transition-all duration-500 tracking-tight"
                >
                  Nitin@shadowcraftfilms.com
                </a>
              </div>
              <div className="absolute -bottom-4 right-0 md:right-auto md:left-0 w-12 h-[1px] bg-white/20 group-hover:w-full transition-all duration-700 ease-in-out" />
            </div>

            {/* Social Section */}
            <div className="flex flex-col gap-6 mt-4 items-end md:items-start">
              <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase font-bold">
                Social Connection
              </p>
              <div className="flex items-center gap-6">
                <a
                  href="https://www.instagram.com/nitingoyalcam"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/60 hover:text-white transition-colors duration-300"
                >
                  <Instagram className="w-6 h-6 stroke-[1.5px]" />
                </a>
                <a
                    href="https://m.imdb.com/name/nm12678088/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white/60 hover:text-white transition-colors duration-300 group/imdb"
                  >
                    <span className="text-sm font-bold tracking-widest text-white/60 group-hover/imdb:text-white transition-colors duration-300">
                      IMDb
                    </span>
                  </a>
                <a
                  href="https://www.linkedin.com/in/nitingoyalcam/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/60 hover:text-white transition-colors duration-300"
                >
                  <Linkedin className="w-6 h-6 stroke-[1.5px]" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
