'use client';

import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function WhatWeDo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const services = [
    'Brand Films',
    'Music Videos',
    'DVC / TVC',
    'Documentary / Corporate films',
    'Original Series',
    'UGC Content',
    'End-to-end Production',
  ];

  useEffect(() => {
    const touchDevice =
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(max-width: 768px)').matches ||
      navigator.maxTouchPoints > 0 ||
      'ontouchstart' in window;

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

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="what-we-do"
      ref={sectionRef}
      className="relative bg-black pt-0 pb-24 md:pb-40 px-4 sm:px-6 overflow-hidden min-h-screen flex items-center"
    >
      {/* Decorative background blur */}
      <div className="absolute top-1/4 -right-1/4 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-none mx-auto relative z-10 px-4 sm:px-8 md:px-12 lg:px-24">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-24 items-start">
          
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="relative lg:sticky lg:top-32"
          >
            <p className="text-white/40 text-xs tracking-[0.3em] uppercase font-semibold mb-6">
              Our Expertise
            </p>
            <h2 className="text-[clamp(3rem,8vw,6rem)] font-bold tracking-tighter text-white leading-[1.05]">
              WHAT<br />WE DO
            </h2>
          </motion.div>

          {/* Services List Section */}
          <div className="flex flex-col w-full mt-8 lg:mt-0">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{
                  duration: 0.8,
                  delay: 0.2 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group border-b border-white/5 hover:border-white/20 transition-colors duration-500 py-6 md:py-8 cursor-default flex items-center"
              >
                <div className="flex items-center gap-6 sm:gap-8">
                  {/* New dash pointer design */}
                  <div className="w-3 h-[2px] bg-white/20 group-hover:w-8 group-hover:bg-white transition-all duration-500 rounded-full" />
                  <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.8rem] font-light tracking-tight text-white/50 group-hover:text-white transition-colors duration-500 group-hover:translate-x-2">
                    {service}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
