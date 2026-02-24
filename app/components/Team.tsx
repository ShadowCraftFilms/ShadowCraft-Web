'use client';

import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { Instagram, Linkedin, Twitter } from 'lucide-react';

export function Team() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const teamMembers = [
    {
      name: 'MARCUS STONE',
      role: 'Creative Director',
      bio: 'Visionary filmmaker with 15+ years crafting award-winning narratives that challenge convention.',
      image:
        'https://images.unsplash.com/photo-1758216959230-f447e3ba0abf?auto=format&fit=crop&w=1080&q=80',
    },
    {
      name: 'ALEXANDRA NOIR',
      role: 'Director of Photography',
      bio: 'Master of light and shadow, bringing unparalleled visual poetry to every frame.',
      image:
        'https://images.unsplash.com/photo-1730272768147-2b1442f8a965?auto=format&fit=crop&w=1080&q=80',
    },
    {
      name: 'JAMES VANCE',
      role: 'Lead Editor',
      bio: 'Architect of emotion, weaving stories with precision and artistic boldness.',
      image:
        'https://images.unsplash.com/photo-1742045016113-6fc7b65f26fe?auto=format&fit=crop&w=1080&q=80',
    },
    {
      name: 'DIANA FROST',
      role: 'Producer',
      bio: 'Strategic powerhouse turning creative visions into cinematic reality with flawless execution.',
      image:
        'https://images.unsplash.com/photo-1628882185379-0dd168dfd07a?auto=format&fit=crop&w=1080&q=80',
    },
    {
      name: 'ELLIOTT KANE',
      role: 'Sound Designer',
      bio: 'Audio alchemist creating immersive soundscapes that elevate every visual moment.',
      image:
        'https://images.unsplash.com/photo-1768884919641-faaea1b3595c?auto=format&fit=crop&w=1080&q=80',
    },
  ];

  return (
    <section ref={sectionRef} className="relative bg-black py-32 px-6 overflow-hidden">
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
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="mb-20"
        >
          <h2 className="text-[12vw] md:text-[8vw] font-bold leading-none tracking-tighter text-white mb-6">
            THE ARTISTS
          </h2>
          <p className="text-xl md:text-2xl text-white/60 font-light max-w-2xl">
            A collective of
            <span className="text-white italic"> visionaries </span>
            pushing the boundaries of cinematic storytelling.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`
                relative group cursor-pointer
                ${index === 1 ? 'md:mt-16' : ''}
                ${index === 2 ? 'lg:mt-32' : ''}
                ${index === 4 ? 'md:mt-24' : ''}
              `}
            >
              {/* Poster Frame */}
              <div className="relative aspect-[3/4] overflow-hidden bg-white/5 border-2 border-white/10 transition-all duration-500 group-hover:border-white">
                
                {/* Image (NO TRANSFORM) */}
                <div className="absolute inset-0">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="
                      w-full h-full object-cover
                      grayscale brightness-75 contrast-125
                      transition-all duration-700 ease-out
                      group-hover:grayscale-0
                      group-hover:brightness-100
                      group-hover:contrast-100
                    "
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                </div>

                {/* OPTIONAL: Remove grain completely if it causes subtle movement */}
                {/* 
                <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none">
                  <div className="grain-animation w-full h-full" />
                </div>
                */}

                {/* Bio Overlay */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    hoveredIndex === index
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 bg-black/95 p-6 flex flex-col justify-center pointer-events-none"
                >
                  <p className="text-white/80 text-sm leading-relaxed mb-6">
                    {member.bio}
                  </p>

                  <div className="flex gap-4">
                    <button className="p-2 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-all duration-300">
                      <Instagram className="w-4 h-4" />
                    </button>
                    <button className="p-2 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-all duration-300">
                      <Linkedin className="w-4 h-4" />
                    </button>
                    <button className="p-2 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-all duration-300">
                      <Twitter className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              </div>

              {/* Name & Role */}
              <div className="mt-6">
                <h3 className="text-2xl font-bold text-white tracking-tight mb-1">
                  {member.name}
                </h3>
                <p className="text-white/40 text-sm tracking-[0.2em] uppercase">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}