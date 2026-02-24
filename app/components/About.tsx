'use client';

import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function About() {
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-white py-32 px-6 overflow-hidden scroll-mt-24"
    >

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Manifesto Header */}
        <div className="grid md:grid-cols-2 gap-16 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
          >
            <div className="mb-2 inline-block px-4 py-2 bg-amber-400/10 rounded-lg border border-amber-400/20">
              <p className="text-xs tracking-[0.3em] text-amber-600 uppercase font-semibold">Our Philosophy</p>
            </div>
            <h2 className="text-[clamp(2.4rem,15vw,8rem)] font-bold leading-[1.02] sm:leading-[0.95] md:leading-[0.85] tracking-tighter text-black mb-8">
              OUR
              <br />
              MANI
              <br />
              FESTO
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="flex flex-col justify-end"
          >
            <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed text-black/90 mb-6">
              Every frame is a
              <br />
              <span className="font-bold italic">statement.</span>
            </p>
            <p className="text-lg text-black/60 leading-relaxed">
              We believe that cinema is not just about capturing moments—it's about
              creating emotions, building worlds, and leaving legacies. Our approach
              is ruthlessly creative, meticulously crafted, and unapologetically bold.
            </p>
          </motion.div>
        </div>

        {/* Asymmetrical Quote Block */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="relative mb-32 bg-gradient-to-br from-black via-black to-black/95 p-12 md:p-20 -mx-6 md:mx-0 md:-mr-20 border border-white/10 shadow-2xl"
        >
          <div className="absolute top-0 left-0 text-[20vw] md:text-[15vw] font-bold text-white/5 leading-none">
            "
          </div>
          <blockquote className="relative z-10 text-[clamp(1.5rem,6vw,4rem)] font-light text-white leading-tight max-w-4xl">
            Film is not about what you see.
            <br />
            It's about what you
            <span className="font-bold italic"> feel.</span>
          </blockquote>
          <p className="mt-8 text-white/60 text-lg tracking-[0.2em] uppercase">
            — Our Philosophy
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {[
            {
              number: '01',
              title: 'Quality',
              description: 'We deliver work that exceeds expectations. Every frame reflects precision and purpose.',
            },
            {
              number: '02',
              title: 'Expert Team',
              description: 'Driven by passion and experience. A team committed to excellence in every project.',
            },
            {
              number: '03',
              title: 'Innovation',
              description: 'We push creative boundaries. Fresh ideas that turn vision into impact.',
            },
            {
              number: '04',
              title: 'Versatility',
              description: 'From films to commercials, we adapt. Every story told with clarity and style.',
            },
            {
              number: '05',
              title: 'Affordability',
              description: 'Premium production without the premium price. Quality made accessible.',
            },
          ].map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: 0.6 + index * 0.2 }}
              className="group relative border border-black/10 p-6 hover:bg-black hover:border-amber-400 hover:shadow-lg hover:shadow-amber-500/20 transition-all duration-500 rounded-lg bg-white/50 backdrop-blur-sm"
            >
              <div className="text-6xl font-bold text-black/5 group-hover:text-amber-400/10 mb-3 transition-colors duration-500">
                {value.number}
              </div>
              <h3 className="text-lg font-bold mb-3 text-black group-hover:text-white transition-colors duration-500">
                {value.title}
              </h3>
              <p className="text-sm text-black/60 group-hover:text-white/70 leading-relaxed transition-colors duration-500">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
