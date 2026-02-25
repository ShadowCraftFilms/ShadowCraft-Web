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
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const webShowFallbackImage =
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1080&q=80';

  const sections = [
    {
      title: 'Our Fiction Work',
      projects: [
        {
          title: 'Checkmate',
          category: 'Harsh Beniwal',
          description: 'Fiction Work',
          link: 'https://youtu.be/NlwVW-_LPBs?si=uE39L9NvrvkuIMPG',
          image: 'https://i.ytimg.com/vi/NlwVW-_LPBs/hqdefault.jpg',
        },
        {
          title: 'Outlast Short Film',
          category: 'Badge 99',
          description: 'Fiction Work',
          link: 'https://youtu.be/mNskHRBjvHw?si=z2B1ZMKssUVyc38d',
          image: 'https://i.ytimg.com/vi/mNskHRBjvHw/hqdefault.jpg',
        },
        {
          title: 'The Great Indian Dosti',
          category: 'Purav Jha',
          description: 'Fiction Work',
          link: 'https://youtu.be/3D5XVxzsHBQ?si=C6BOWkbyboCSJXCE',
          image: 'https://i.ytimg.com/vi/3D5XVxzsHBQ/hqdefault.jpg',
        },
        {
          title: 'Mera Junior',
          category: 'Amit Bhadana',
          description: 'Fiction Work',
          link: 'https://youtu.be/YTRC7Ym7z1w?si=a2fh8C780F2tVa9D',
          image: 'https://i.ytimg.com/vi/YTRC7Ym7z1w/hqdefault.jpg',
        },
      ],
    },
    {
      title: 'Web Show',
      projects: [
        {
          title: 'Work From Hills',
          category: 'Zee5',
          description: 'Series of 6 Ep. · Hasley India',
          link: 'https://youtube.com/playlist?list=PLl_PbZnO2JTcFWNE5RqogLngPDUmF3ZTH&si=kuz7d4HausKuxZXB',
          image: webShowFallbackImage,
        },
        {
          title: '9/11',
          category: 'Gaurav Arora',
          description: 'Series of 5 Ep.',
          link: 'https://youtube.com/playlist?list=PLLvDfpMhGw420ax8Z432vHtiI2fEW191O&si=SmY5_AjO5DCTuNFr',
          image: webShowFallbackImage,
        },
        {
          title: 'Boys Hostel',
          category: 'Hasley India',
          description: 'Series of 6 Ep.',
          link: 'https://youtube.com/playlist?list=PLl_PbZnO2JTcFQS_Q8S7rkZpAbLInrzKd&si=munpAgwvQuYR9MpF',
          image: webShowFallbackImage,
        },
        {
          title: 'Side by Side',
          category: 'Hasley India',
          description: 'Series of 5 Ep.',
          link: 'https://youtu.be/J_8EzN47rz8?si=DAfVzcAKms6bbQu7',
          image: webShowFallbackImage,
        },
      ],
    },
    {
      title: 'Music Videos',
      projects: [
        {
          title: 'Aditya Rikhari - Paaro (Official Video)',
          category: 'Music Video',
          description: '',
          link: 'https://youtu.be/DxsDekHDKXo?si=5HWKEBEqKk43pSnE',
          image: 'https://i.ytimg.com/vi/DxsDekHDKXo/hqdefault.jpg',
        },
        {
          title: 'Twin Strings - Woh Tum Ho ft. Hansika Pareek (Official Music Video)',
          category: 'Music Video',
          description: '',
          link: 'https://youtu.be/o_2zUNUdzNs?si=Sam4-uhnr1pZ0gNV',
          image: 'https://i.ytimg.com/vi/o_2zUNUdzNs/hqdefault.jpg',
        },
        {
          title:
            'EP: Ibtida | Main Na Jaanu Kyun | Jubin Nautiyal, Faridkot, IP, Rajarshi | Sanam, Abigail | Bhushan K',
          category: 'Music Video',
          description: '',
          link: 'https://youtu.be/eEGvx1kaw4Q?si=v8zB5dsr376uD3eT',
          image: 'https://i.ytimg.com/vi/eEGvx1kaw4Q/hqdefault.jpg',
        },
        {
          title: 'Aditya Rikhari - Humdum (Official Music Video)',
          category: 'Music Video',
          description: '',
          link: 'https://youtu.be/HEGQOuo66jY?si=_5lISbrlUJIFvgqB',
          image: 'https://i.ytimg.com/vi/HEGQOuo66jY/hqdefault.jpg',
        },
        {
          title: 'Chai Aur Tum | MC SQUARE | Prod. by Jxsie Beats (Official Music Video)',
          category: 'Music Video',
          description: '',
          link: 'https://youtu.be/jhO8rOtIBUM?si=CjNSAeYheMA0w-M3',
          image: 'https://i.ytimg.com/vi/jhO8rOtIBUM/hqdefault.jpg',
        },
        {
          title:
            'Elvish Yadav | Meter Khench Ke (Official Video) | R Cruze, Virtual_Af, Love Kataria, FIza Chaudhary',
          category: 'Music Video',
          description: '',
          link: 'https://youtu.be/CRL-kbzVCjw?si=3oQZKec8hpkfexI_',
          image: 'https://i.ytimg.com/vi/CRL-kbzVCjw/hqdefault.jpg',
        },
        {
          title: 'Aditya Rikhari - TERI YAAD (Video)',
          category: 'Music Video',
          description: '',
          link: 'https://youtu.be/R-sh3kfdHQ4?si=CjJbEotcYojXbN1S',
          image: 'https://i.ytimg.com/vi/R-sh3kfdHQ4/hqdefault.jpg',
        },
        {
          title: 'Twin Strings Lounge - Sufiyana Sham | Season 1 • Ep 1',
          category: 'Music Video',
          description: '',
          link: 'https://youtu.be/VlyLyBqNvVE?si=0R0B-WqcqH8ZUNCf',
          image: 'https://i.ytimg.com/vi/VlyLyBqNvVE/hqdefault.jpg',
        },
      ],
    },
  ];

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-gradient-to-b from-black via-black to-black/95 py-32 px-6 overflow-hidden scroll-mt-24"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/3 rounded-full blur-3xl" />
      {/* Film Strip Effect */}
      <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1 }}
          className="mb-20"
        >
          <div className="mb-6 inline-flex items-center gap-3 px-4 py-2 bg-white/10 rounded-lg border border-white/30">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse shadow-lg shadow-white/50"></span>
            <p className="text-white text-xs tracking-[0.3em] uppercase font-semibold">Portfolio</p>
          </div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-[clamp(2.4rem,12vw,8rem)] font-bold leading-[1.1] sm:leading-[1.05] md:leading-none tracking-tighter text-white">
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

        {/* Gallery Sections */}
        <div className="space-y-16">
          {sections.map((section, sectionIndex) => (
            <div key={section.title} className="space-y-8">
              <div className="flex items-end justify-between">
                <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                  {section.title}
                </h3>
                <div className="hidden md:block text-white/15 text-4xl font-bold">
                  //
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 [perspective:900px]">
                {section.projects.map((project, projectIndex) => {
                  const uniqueIndex = sectionIndex * 100 + projectIndex;
                  const isHovered = hoveredIndex === uniqueIndex;
                  const isDimmed = hoveredIndex !== null && !isHovered;

                  return (
                    <motion.a
                      key={project.title}
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title}`}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={
                        isVisible
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0.95 }
                      }
                      transition={{
                        duration: 0.6,
                        delay: (sectionIndex * 3 + projectIndex) * 0.08,
                      }}
                      onMouseEnter={() => setHoveredIndex(uniqueIndex)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      className={`group relative aspect-[3/4] overflow-hidden cursor-pointer transition-all duration-500 will-change-transform transform-gpu [transform-style:preserve-3d] hover:shadow-[0_20px_60px_rgba(255,255,255,0.06)] ${
                        isHovered
                          ? 'z-10 shadow-[0_60px_140px_rgba(0,0,0,0.75)] [transform:translateY(-28px)_scale(1.14)_rotateX(12deg)_rotateY(-12deg)_translateZ(40px)]'
                          : isDimmed
                            ? 'blur-[2px] opacity-70 [transform:translateY(0)_scale(0.98)_rotateX(0deg)_rotateY(0deg)_translateZ(0)]'
                            : '[transform:translateY(0)_scale(1)_rotateX(0deg)_rotateY(0deg)_translateZ(0)]'
                      }`}
                    >
                      {/* Image Layer (NO TRANSFORM AT ALL) */}
                      <div className="absolute inset-0 [transform:translateZ(30px)]">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover 
                             grayscale-0 brightness-100 saturate-125
                             transition-all duration-700 ease-out 
                             group-hover:brightness-110 
                             group-hover:saturate-150"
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
                      <div className="absolute inset-0 p-6 flex flex-col justify-end pointer-events-none [transform:translateZ(50px)]">
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={
                            hoveredIndex === uniqueIndex
                              ? { y: 0, opacity: 1 }
                              : { y: 20, opacity: 0 }
                          }
                          transition={{ duration: 0.3 }}
                          className="mb-4"
                        >
                          <div className="inline-block bg-gradient-to-r from-white via-white to-white px-3 py-1.5 rounded-full mb-3 shadow-lg shadow-white/30">
                            <p className="text-black font-bold text-xs tracking-[0.3em] uppercase">
                              {project.category}
                            </p>
                          </div>
                          {project.description ? (
                            <p className="text-white/80 text-sm leading-relaxed">
                              {project.description}
                            </p>
                          ) : null}
                        </motion.div>

                        <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                          {project.title}
                        </h3>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}