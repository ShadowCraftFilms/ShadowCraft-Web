'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import founderImage from '../images/founder.png';

export function Team() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="founder"
      ref={sectionRef}
      className="relative bg-black pt-0 pb-24 md:pb-32 px-4 sm:px-6 overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/3 rounded-full blur-3xl" />
      {/* Horizontal Line Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, white 0px, white 1px, transparent 1px, transparent 12px)',
          }}
        />
      </div>

      <div className="w-full max-w-none mx-auto px-4 sm:px-8 md:px-12 lg:px-24 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1 }}
          className="mb-8 md:mb-12"
        >
          {/* <div className="mb-4 inline-block px-4 py-2 bg-white/10 rounded-lg border border-white/30">
            <p className="text-white text-xs tracking-[0.3em] uppercase font-semibold">Meet The Visionary</p>
          </div>           */}
          <h2 className="text-[clamp(2.4rem,10vw,7rem)] font-bold text-white tracking-tight mb-4 md:mb-6">
            OUR FOUNDER
          </h2>
          <p className="text-base sm:text-lg md:text-2xl text-white/60 font-light max-w-2xl">
            The voice behind Shadowcraft Films, shaping stories with empathy and a
            relentless eye for everyday beauty.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative touch-no-hover overflow-hidden border-2 border-white/30 bg-gradient-to-br from-white/10 to-white/0 rounded-xl shadow-2xl shadow-white/10 backdrop-blur-sm hover:border-white/50 hover:shadow-white/20 transition-all duration-500"
        >
          <div className="grid md:grid-cols-[1.1fr_1.9fr]">
            <div className="relative min-h-[240px] sm:min-h-[320px] md:min-h-[420px]">
              <Image
                src={founderImage}
                alt="Shadowcraft Films founder"
                fill
                priority
                className="object-cover grayscale brightness-85 hover:brightness-95 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
            </div>
            <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center bg-gradient-to-br from-white/10 to-transparent">
              <p className="text-sm sm:text-base md:text-xl text-white/80 leading-relaxed font-light">
                <span className="block mb-4">
                  I am a filmmaker whose vision goes beyond making videos look beautiful. For me, it is about
                  helping people truly see and feel what the story holds, whether it is an ad, a music video, or a
                  product film.
                </span>
                <span className="block mb-4">
                  My work is to make the viewer feel something through the visuals I create. I focus on capturing
                  moments in the most natural and honest way, so they connect without effort and stay with you.
                </span>
                <span className="block mb-8">
                  Cinema, for me, is not just fiction. It is a new beginning, every single day.
                </span>
                <span className="block">
                  I'm Nitin Goyal. And I'm just someone who believes that every story deserves to be felt.
                </span>
              </p>
              {/* <p className="mt-6 text-white/60 text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase">
                - Nitin Goyal
              </p> */}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}