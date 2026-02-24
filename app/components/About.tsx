'use client';

import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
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
    <section ref={sectionRef} className="relative bg-white py-32 px-6 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, #000 0px, #000 1px, transparent 1px, transparent 4px)',
        }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Manifesto Header */}
        <div className="grid md:grid-cols-2 gap-16 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
          >
            <h2 className="text-[15vw] md:text-[8vw] font-bold leading-[0.85] tracking-tighter text-black mb-8">
              OUR
              <br />
              MANI
              <br />
              FESTO
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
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
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="relative mb-32 bg-black p-12 md:p-20 -mx-6 md:mx-0 md:-mr-20"
        >
          <div className="absolute top-0 left-0 text-[20vw] md:text-[15vw] font-bold text-white/5 leading-none">
            "
          </div>
          <blockquote className="relative z-10 text-3xl md:text-5xl lg:text-6xl font-light text-white leading-tight max-w-4xl">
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
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {[
            {
              number: '01',
              title: 'Uncompromising Vision',
              description: 'We don\'t follow trends. We set them. Every project is a unique cinematic experience.',
            },
            {
              number: '02',
              title: 'Artistic Excellence',
              description: 'From concept to final cut, we obsess over every detail. Perfection is our baseline.',
            },
            {
              number: '03',
              title: 'Bold Storytelling',
              description: 'We create narratives that challenge, inspire, and resonate long after the credits roll.',
            },
          ].map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 + index * 0.2 }}
              className="group relative border border-black/10 p-8 hover:bg-black hover:border-black transition-all duration-500"
            >
              <div className="text-8xl font-bold text-black/5 group-hover:text-white/5 mb-4 transition-colors duration-500">
                {value.number}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black group-hover:text-white transition-colors duration-500">
                {value.title}
              </h3>
              <p className="text-black/60 group-hover:text-white/70 leading-relaxed transition-colors duration-500">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
