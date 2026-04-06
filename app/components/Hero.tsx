'use client';

import { motion } from 'motion/react';

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full overflow-hidden bg-black"
    >
      {/* Film Grain Overlay */}
      <div className="absolute inset-0 z-10 opacity-40 mix-blend-overlay pointer-events-none">
        <div className="w-full h-full" />
      </div>

      {/* Cinematic Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10 z-10" />
        <video
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="https://res.cloudinary.com/dhlwv9p64/video/upload/so_0,w_1280,q_auto:eco,f_auto/v1773255073/Shadow_Craft_Films_2_jzhm7x.jpg"
        >
          <source src="https://res.cloudinary.com/dhlwv9p64/video/upload/q_auto:eco,f_auto/v1773255073/Shadow_Craft_Films_2_jzhm7x.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Light Leak Effect */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-radial from-white/15 to-transparent blur-3xl opacity-40 z-20" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      {/* Hero Content */}
      <div className="relative z-30 min-h-[100svh] flex items-center justify-center px-4 sm:px-6">
        <div className="w-full max-w-none mx-auto text-center flex flex-col items-center px-4 sm:px-8 md:px-12 lg:px-24">

          <div className="relative">
            <h1 className="text-[clamp(1.2rem,7.5vw,5.5rem)] font-bold leading-[1.02] sm:leading-[0.95] md:leading-[0.9] tracking-[0.02em] text-white mb-6 uppercase drop-shadow-lg flex flex-col items-center whitespace-nowrap">
              <div className="flex items-center justify-center">
                <span className='stroke-text drop-shadow-md'>S</span>
                <motion.span
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 'auto', opacity: 1 }}
                  transition={{ delay: 1.0, duration: 1.5, ease: "easeInOut" }}
                  style={{ willChange: "width, opacity" }}
                  className="inline-block overflow-hidden whitespace-nowrap stroke-text drop-shadow-md"
                >
                  HADOW
                </motion.span>
                <span className="ml-[0.05em] stroke-text drop-shadow-md">C</span>
                <motion.span
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 'auto', opacity: 1 }}
                  transition={{ delay: 1.0, duration: 1.5, ease: "easeInOut" }}
                  style={{ willChange: "width, opacity" }}
                  className="inline-block overflow-hidden whitespace-nowrap stroke-text drop-shadow-md"
                >
                  RAFT
                </motion.span>
                <span className="ml-[0.05em] stroke-text drop-shadow-md">F</span>
                <motion.span
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 'auto', opacity: 1 }}
                  transition={{ delay: 1.0, duration: 1.5, ease: "easeInOut" }}
                  style={{ willChange: "width, opacity" }}
                  className="inline-block overflow-hidden whitespace-nowrap stroke-text drop-shadow-md"
                >
                  ILMS
                </motion.span>
              </div>
              {/* <div className="flex items-center justify-center">
              </div> */}
            </h1>
          </div>

          <p className="text-xs sm:text-base md:text-lg lg:text-2xl text-white font-light tracking-tight uppercase mb-10 md:mb-12 drop-shadow-md">
            Minimal · Honest · Cinematic
          </p>

          <div className="pointer-events-auto">
            <button className="w-full sm:w-auto px-8 sm:px-12 py-3 sm:py-4 border-2 border-white text-white uppercase tracking-[0.2em] text-xs sm:text-sm hover:text-black hover:bg-white rounded-lg shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)] backdrop-blur-sm bg-black/20">
              <a href="#work" className="flex items-center justify-center gap-2">Explore Our Work</a>
            </button>
          </div>

          {/* Vertical Text */}
          <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:block z-40 pointer-events-none">
            <p className="text-white/60 text-xs tracking-[0.5em] uppercase [writing-mode:vertical-lr] rotate-180 drop-shadow-md">
              Shadowcraft Films
            </p>
          </div>

          {/* Scroll Indicator */}
          {/* <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
            <span className="text-white/60 text-[10px] uppercase tracking-[0.3em]">Scroll to Immerse</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
          </div> */}
        </div>
      </div>
    </section>
  );
}
