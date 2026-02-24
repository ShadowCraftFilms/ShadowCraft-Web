'use client';

import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';

export function Work() {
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

  const projects = [
    {
      title: 'MIDNIGHT NOIR',
      category: 'Feature Film',
      description:
        'A dark psychological thriller exploring the depths of human consciousness',
      image:
        'https://images.unsplash.com/photo-1742045016113-6fc7b65f26fe?auto=format&fit=crop&w=1080&q=80',
    },
    {
      title: 'URBAN PULSE',
      category: 'Commercial',
      description:
        'High-energy brand film capturing the rhythm of modern city life',
      image:
        'https://images.unsplash.com/photo-1768884919641-faaea1b3595c?auto=format&fit=crop&w=1080&q=80',
    },
    {
      title: 'PORTRAIT IN SHADOWS',
      category: 'Documentary',
      description:
        'Intimate exploration of visionary artists and their creative process',
      image:
        'https://images.unsplash.com/photo-1758216959230-f447e3ba0abf?auto=format&fit=crop&w=1080&q=80',
    },
    {
      title: 'MONOCHROME DREAMS',
      category: 'Music Video',
      description:
        'Experimental visual narrative pushing the boundaries of cinematography',
      image:
        'https://images.unsplash.com/photo-1628882185379-0dd168dfd07a?auto=format&fit=crop&w=1080&q=80',
    },
    {
      title: 'THE ARCHITECTS',
      category: 'Short Film',
      description:
        'Award-winning narrative about ambition, legacy, and artistic vision',
      image:
        'https://images.unsplash.com/photo-1578070357179-e51bb0dcf9e4?auto=format&fit=crop&w=1080&q=80',
    },
    {
      title: 'BEHIND THE LENS',
      category: 'Brand Film',
      description:
        'Cinematic showcase of craftsmanship and creative excellence',
      image:
        'https://images.unsplash.com/photo-1556912300-3017f3de2aa6?auto=format&fit=crop&w=1080&q=80',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-black py-32 px-6 overflow-hidden"
    >
      {/* Film Strip Effect */}
      <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="mb-20"
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-[12vw] md:text-[8vw] font-bold leading-none tracking-tighter text-white">
              OUR WORK
            </h2>
            <div className="hidden md:block text-white/20 text-6xl font-bold">
              ///
            </div>
          </div>
          <p className="text-xl md:text-2xl text-white/60 font-light max-w-2xl">
            A curated collection of cinematic experiences that
            <span className="text-white italic"> define excellence.</span>
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative aspect-[3/4] overflow-hidden cursor-pointer transition-shadow duration-500 hover:shadow-[0_20px_60px_rgba(255,255,255,0.06)]"
            >
              {/* Image Layer (NO TRANSFORM AT ALL) */}
              <div className="absolute inset-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover 
                             grayscale brightness-75 
                             transition-all duration-700 ease-out 
                             group-hover:grayscale-0 
                             group-hover:brightness-100"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 
                                bg-gradient-to-t 
                                from-black via-black/60 to-transparent 
                                opacity-80 
                                group-hover:opacity-60 
                                transition-opacity duration-500" />
              </div>

              {/* OPTIONAL: Remove this completely if grain causes movement */}
              {/* <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none">
                <div className="grain-animation w-full h-full" />
              </div> */}

              {/* Content Overlay */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end pointer-events-none">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={
                    hoveredIndex === index
                      ? { y: 0, opacity: 1 }
                      : { y: 20, opacity: 0 }
                  }
                  transition={{ duration: 0.3 }}
                  className="mb-4"
                >
                  <p className="text-white/60 text-sm tracking-[0.3em] uppercase mb-2">
                    {project.category}
                  </p>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </motion.div>

                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}