'use client';

import { motion } from 'motion/react';
import { useRef, useState, useEffect } from 'react';

export function Showreel() {
  const sectionRef = useRef<HTMLElement>(null);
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
        } else if (!touchDevice) {
          setIsVisible(false);
        }
      },
      { threshold: 0.2 } // slightly higher → avoids flicker
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  // 🔥 Optimized Cloudinary URL
  const videoBase =
    "https://res.cloudinary.com/dhlwv9p64/video/upload/f_auto,q_auto:low,w_960/v1773255073/Shadow_Craft_Films_2_jzhm7x";

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-black overflow-hidden py-12 md:py-24"
    >
      <div className="w-full mx-auto px-0 sm:px-4">
        <motion.div
          initial={isTouch ? false : { opacity: 0, y: 40 }}
          animate={isVisible || isTouch ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
          className="relative w-full sm:rounded-2xl md:rounded-[40px] overflow-hidden bg-black"
          style={{ aspectRatio: '16/9' }}
        >
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="none" // 🔥 IMPORTANT (was auto before)
            poster="/fallback.webp" // 🔥 add a lightweight image
          >
            {/* WebM (faster, smaller) */}
            <source src={`${videoBase}.webm`} type="video/webm" />

            {/* MP4 fallback */}
            <source src={`${videoBase}.mp4`} type="video/mp4" />

            Your browser does not support the video tag.
          </video>
        </motion.div>
      </div>
    </section>
  );
}