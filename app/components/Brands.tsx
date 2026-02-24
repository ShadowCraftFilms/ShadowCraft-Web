'use client';

import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';

export function Brands() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const brands = [
    'NETFLIX',
    'DISNEY+',
    'ZEE5',
    'MINI TV',
    'T-SERIES',
    'ZEE MUSIC CO.',
    'SONY MUSIC',
    'TWIN STRINGS',
    'KUKU FM',
    'AQUALENS',
    'QAADU',
    'SPRINGTEK',
    'SAMSUNG',
    'FNP',
    'NISSAN',
    'CEAT',
  ];

  return (
    <section
      id="trusted"
      ref={sectionRef}
      className="relative bg-white py-32 px-6 overflow-hidden scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-[clamp(2.2rem,10vw,6rem)] font-bold leading-[1.1] sm:leading-[1.05] md:leading-none tracking-tighter text-black mb-6">
            TRUSTED BY
            <br />
            THE BEST
          </h2>
          <div className="w-24 h-[2px] bg-black mx-auto" />
        </motion.div>

        {/* Brand Grid with Invert Hover Effect */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {brands.map((brand, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`
                relative aspect-video flex items-center justify-center border-2 
                transition-all duration-500 cursor-pointer overflow-hidden
                ${
                  hoveredIndex === index
                    ? 'bg-black border-black'
                    : 'bg-white border-black'
                }
              `}
            >
              {/* Background Slide Effect */}
              <div
                className={`
                  absolute inset-0 bg-black transform origin-bottom transition-transform duration-500
                  ${hoveredIndex === index ? 'scale-y-100' : 'scale-y-0'}
                `}
              />

              {/* Brand Name */}
              <p
                className={`
                  relative z-10 text-xl md:text-2xl font-bold tracking-tighter transition-all duration-500
                  ${hoveredIndex === index ? 'text-white' : 'text-black'}
                `}
              >
                {brand}
              </p>

              {/* Corner Accents */}
              <div
                className={`
                  absolute top-2 left-2 w-4 h-4 border-l border-t transition-colors duration-500
                  ${hoveredIndex === index ? 'border-white' : 'border-black/20'}
                `}
              />
              <div
                className={`
                  absolute bottom-2 right-2 w-4 h-4 border-r border-b transition-colors duration-500
                  ${hoveredIndex === index ? 'border-white' : 'border-black/20'}
                `}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="text-2xl md:text-3xl font-light text-black/60 italic">
            When excellence is the standard,
            <br />
            <span className="font-bold text-black">they choose us.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
