'use client';

import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import workfromhillsImage from '../images/web-shows/Workfromhills-Cover.png';
import ninetelevenImage from '../images/web-shows/911GauravArora-cover.png';
import boyshostelImage from '../images/web-shows/Boyshostel-cover.png';

export function Work() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);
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
    if (touchDevice) {
      setIsVisible(true);
      return;
    }

    const updateVisibilityFromRect = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.85 && rect.bottom > 0;
      setIsVisible(inView);
    };

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    updateVisibilityFromRect();
    window.addEventListener('scroll', updateVisibilityFromRect, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateVisibilityFromRect);
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#work') {
        setIsVisible(true);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const projectSections = [
    {
      section: 'Fiction Work',
      projects: [
        {
          title: 'Checkmate',
          category: 'Harsh Beniwal',
          description: undefined,
          link: 'https://youtu.be/NlwVW-_LPBs',
          image: 'https://i.ytimg.com/vi/NlwVW-_LPBs/hqdefault.jpg',
        },
        {
          title: 'Outlast Short Film',
          category: 'Badge 99',
          description: undefined,
          link: 'https://youtu.be/mNskHRBjvHw',
          image: 'https://i.ytimg.com/vi/mNskHRBjvHw/hqdefault.jpg',
        },
        {
          title: 'The Great Indian Dosti',
          category: 'Purav Jha',
          description: undefined,
          link: 'https://youtu.be/3D5XVxzsHBQ',
          image: 'https://i.ytimg.com/vi/3D5XVxzsHBQ/hqdefault.jpg',
        },
        {
          title: 'Mera Junior',
          category: 'Amit Bhadana',
          description: undefined,
          link: 'https://youtu.be/YTRC7Ym7z1w',
          image: 'https://i.ytimg.com/vi/YTRC7Ym7z1w/hqdefault.jpg',
        },
      ],
    },
    {
      section: 'Web Shows',
      projects: [
        {
          title: 'Work from Hills',
          category: 'Zee5 / Hasley India',
          description: 'Series of 6 Ep.',
          link: 'https://youtube.com/playlist?list=PLl_PbZnO2JTcFWNE5RqogLngPDUmF3ZTH',
          image: workfromhillsImage.src,
        },
        {
          title: '9/11',
          category: 'Gaurav Arora',
          description: 'Series of 5 Ep.',
          link: 'https://youtube.com/playlist?list=PLLvDfpMhGw420ax8Z432vHtiI2fEW191O',
          image: ninetelevenImage.src,
        },
        {
          title: 'Boys Hostel',
          category: 'Hasley India',
          description: 'Series of 6 Ep.',
          link: 'https://youtube.com/playlist?list=PLl_PbZnO2JTcFQS_Q8S7rkZpAbLInrzKd',
          image: boyshostelImage.src,
        },
        {
          title: 'Side by Side',
          category: 'Hasley India',
          description: 'Series of 5 Ep.',
          link: 'https://youtu.be/J_8EzN47rz8',
          image: 'https://i.ytimg.com/vi/J_8EzN47rz8/hqdefault.jpg',
        },
      ],
    },
    {
      section: 'Music Videos',
      projects: [
        {
          title: 'Aditya Rikhari – Paaro',
          category: 'Music',
          description: undefined,
          link: 'https://youtu.be/DxsDekHDKXo',
          image: 'https://i.ytimg.com/vi/DxsDekHDKXo/hqdefault.jpg',
        },
        {
          title: 'Twin Strings – Woh Tum Ho',
          category: 'Music',
          description: undefined,
          link: 'https://youtu.be/o_2zUNUdzNs',
          image: 'https://i.ytimg.com/vi/o_2zUNUdzNs/hqdefault.jpg',
        },
        {
          title: 'Main Na Jaanu Kyun',
          category: 'Music',
          description: undefined,
          link: 'https://youtu.be/eEGvx1kaw4Q',
          image: 'https://i.ytimg.com/vi/eEGvx1kaw4Q/hqdefault.jpg',
        },
        {
          title: 'Aditya Rikhari – Humdum',
          category: 'Music',
          description: undefined,
          link: 'https://youtu.be/HEGQOuo66jY',
          image: 'https://i.ytimg.com/vi/HEGQOuo66jY/hqdefault.jpg',
        },
        {
          title: 'Chai Aur Tum | MC SQUARE',
          category: 'Music',
          description: undefined,
          link: 'https://youtu.be/jhO8rOtIBUM',
          image: 'https://i.ytimg.com/vi/jhO8rOtIBUM/hqdefault.jpg',
        },
        {
          title: 'Elvish Yadav – Meter Khench Ke',
          category: 'Music',
          description: undefined,
          link: 'https://youtu.be/CRL-kbzVCjw',
          image: 'https://i.ytimg.com/vi/CRL-kbzVCjw/hqdefault.jpg',
        },
        {
          title: 'Aditya Rikhari – Teri Yaad',
          category: 'Music',
          description: undefined,
          link: 'https://youtu.be/R-sh3kfdHQ4',
          image: 'https://i.ytimg.com/vi/R-sh3kfdHQ4/hqdefault.jpg',
        },
        {
          title: 'Twin Strings Lounge – Sufiyana Sham',
          category: 'Music',
          description: undefined,
          link: 'https://youtu.be/VlyLyBqNvVE',
          image: 'https://i.ytimg.com/vi/VlyLyBqNvVE/hqdefault.jpg',
        },
      ],
    },
  ];

  let globalProjectIndex = 0;

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouse({ x, y });
  };

  const handlePointerEnter = (
    index: number,
    e: React.PointerEvent<HTMLAnchorElement>
  ) => {
    if (e.pointerType !== 'mouse') {
      return;
    }
    setHoveredIndex(index);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') {
      return;
    }
    setHoveredIndex(null);
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-black py-24 md:py-40 px-4 sm:px-6 overflow-hidden scroll-mt-24"
    >
      {/* Ambient Background Glow */}
      {hoveredIndex !== null && (
        <div className="absolute inset-0 pointer-events-none transition-opacity duration-700">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_70%)] animate-pulse" />
        </div>
      )}

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <motion.div
          initial={isTouch ? false : { opacity: 0, y: 60 }}
          animate={isVisible || isTouch ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="mb-16 md:mb-32"
        >
          <p className="text-white/40 uppercase tracking-[0.3em] text-sm mb-6">
            Portfolio
          </p>
          <h2 className="text-[clamp(2.4rem,10vw,7rem)] font-bold text-white tracking-tight">
            OUR WORK
          </h2>
          <p className="text-white/60 text-base sm:text-lg md:text-xl mt-4 sm:mt-6 max-w-2xl">
            Stories engineered for emotion. Built for the big screen.
          </p>
        </motion.div>

        {/* SECTIONS */}
        {projectSections.map((sectionData) => (
          <div key={sectionData.section} className="mb-20 md:mb-32">
            {/* SECTION HEADING */}
            <motion.h3
              initial={isTouch ? false : { opacity: 0, x: -50 }}
              animate={isVisible || isTouch ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-8 sm:mb-12 tracking-tight"
            >
              {sectionData.section}
            </motion.h3>

            {/* GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 lg:gap-20 [perspective:2000px] mb-8">
              {sectionData.projects.map((project, index) => {
                const isHovered = hoveredIndex === globalProjectIndex;
                const isDimmed =
                  hoveredIndex !== null && !isHovered;

                const rotateX = isHovered ? -mouse.y * 18 : 0;
                const rotateY = isHovered ? mouse.x * 18 : 0;

                const currentIndex = globalProjectIndex;
                globalProjectIndex++;

                return (
                  <motion.a
                    key={`${sectionData.section}-${project.title}`}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onPointerEnter={(e) => handlePointerEnter(currentIndex, e)}
                    onPointerLeave={handlePointerLeave}
                    onPointerMove={handlePointerMove}
                    initial={isTouch ? false : { opacity: 0, y: 100 }}
                    animate={isVisible || isTouch ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 1.2, delay: index * 0.2 }}
                    className={`
                      group touch-no-hover relative aspect-[3/4] rounded-2xl overflow-hidden
                      transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
                      will-change-transform transform-gpu
                      ${isHovered ? 'z-40 scale-[1.1]' : ''}
                      ${isDimmed ? 'opacity-30 blur-[3px] scale-[0.94]' : ''}
                    `}
                    style={{
                      transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
                      transformStyle: 'preserve-3d',
                    }}
                  >

                    {/* LETTERBOX BARS */}
                    <div className={`absolute top-0 left-0 w-full bg-black transition-all duration-700 ${isHovered ? 'h-6 sm:h-8' : 'h-0'}`} />
                    <div className={`absolute bottom-0 left-0 w-full bg-black transition-all duration-700 ${isHovered ? 'h-6 sm:h-8' : 'h-0'}`} />

                    {/* IMAGE */}
                    <div className="absolute inset-0">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover
                        transition-transform duration-[2500ms] ease-out
                        group-hover:scale-[1.2]"
                      />

                      {/* Deep Cinematic Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-700" />
                    </div>

                    {/* Cursor Light Bloom */}
                    {isHovered && (
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background: `radial-gradient(circle at ${
                            (mouse.x + 0.5) * 100
                          }% ${(mouse.y + 0.5) * 100
                          }%, rgba(255,255,255,0.18), transparent 60%)`,
                        }}
                      />
                    )}

                    {/* Film Grain Overlay */}
                    <div className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

                    {/* Vignette */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.8)_100%)] opacity-70 pointer-events-none" />

                    {/* CONTENT */}
                    <div
                      className="absolute inset-0 p-8 flex flex-col justify-end"
                      style={{ transform: 'translateZ(80px)' }}
                    >
                      <span className="text-xs tracking-[0.4em] uppercase text-white/70 mb-3">
                        {project.category}
                      </span>

                      <h3 className="text-3xl font-semibold text-white leading-tight">
                        {project.title}
                      </h3>

                      {project.description && (
                        <p className="text-white/60 text-sm mt-3">
                          {project.description}
                        </p>
                      )}
                    </div>

                  </motion.a>
                );
              })}
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}