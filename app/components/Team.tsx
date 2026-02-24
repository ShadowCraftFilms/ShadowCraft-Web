'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import founderImage from '../images/founder.png';

export function Team() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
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
      className="relative bg-black py-32 px-6 overflow-hidden scroll-mt-24"
    >
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1 }}
          className="mb-16"
        >
          <h2 className="text-[clamp(2.4rem,12vw,8rem)] font-bold leading-[1.1] sm:leading-[1.05] md:leading-none tracking-tighter text-white mb-6">
            OUR FOUNDER
          </h2>
          <p className="text-xl md:text-2xl text-white/60 font-light max-w-2xl">
            The voice behind Shadowcraft Films, shaping stories with empathy and a
            relentless eye for everyday beauty.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative overflow-hidden border border-white/10 bg-white/5"
        >
          <div className="grid md:grid-cols-[1.1fr_1.9fr]">
            <div className="relative min-h-[320px] md:min-h-[420px]">
              <Image
                src={founderImage}
                alt="Shadowcraft Films founder"
                fill
                priority
                className="object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            </div>
            <div className="p-10 md:p-12 flex flex-col justify-center">
              <p className="text-lg md:text-2xl text-white/75 leading-relaxed font-light">
                <span className="block mb-4">
                  I love the challenge of telling your story in visual form and
                  getting people to feel something.
                </span>
                <span className="block mb-4">
                  As for my own style, I enjoy embracing natural lights, like
                  straying away from conventional film-making techniques.
                </span>
                <span className="block">
                  My focus is to find and create beauty in everyday.
                </span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}