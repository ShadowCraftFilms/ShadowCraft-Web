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
      className="relative bg-black py-12 md:py-20 px-4 sm:px-6 overflow-hidden min-h-screen flex items-center"
    >
      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-white/5 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px]" />
      </div>

      {/* Film Grain Mesh */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" 
           style={{ backgroundImage: `url('https://grainy-gradients.vercel.app/noise.svg')` }} />

      <div className="w-full max-w-none mx-auto relative z-10 px-4 sm:px-8 md:px-12 lg:px-24">
        <div className="grid lg:grid-cols-[1fr_1.8fr] gap-12 lg:gap-24 items-start">
          
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="relative lg:sticky lg:top-32"
          >
            <p className="text-white/30 text-[10px] sm:text-xs tracking-[0.5em] uppercase font-bold mb-8 flex items-center gap-4">
              <span className="w-12 h-px bg-white/20" />
              Our Expertise
            </p>
            <h2 className="text-[clamp(2.5rem,8vw,5.5rem)] font-black tracking-tighter text-white leading-[0.9] mb-4">
              WHAT<br />WE DO
            </h2>
            <div className="w-24 h-2 bg-white mt-10 md:mt-16 sm:block hidden" />
          </motion.div>

          {/* Services List Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-0 w-full mt-12 lg:mt-0 lg:ml-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                transition={{
                  duration: 0.8,
                  delay: 0.1 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group border-b border-white/10 py-5 cursor-default relative overflow-hidden"
              >
                <div className="flex items-center gap-6">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tighter text-white/80 group-hover:text-white group-hover:translate-x-2 transition-all duration-500 leading-none">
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

