'use client';

import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import workfromhillsImage from '../images/web-shows/Workfromhills-Cover.png';
import ninetelevenImage from '../images/web-shows/911GauravArora-cover.png';
import boyshostelImage from '../images/web-shows/Boyshostel-cover.png';

const InstagramEmbed = ({
  embedUrl,
}: {
  embedUrl: string;
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const embedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (embedRef.current) observer.unobserve(embedRef.current);
        }
      },
      { rootMargin: '200px' } 
    );

    if (embedRef.current) observer.observe(embedRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={embedRef}
      className="relative w-full rounded-2xl overflow-hidden border border-white/10 bg-zinc-900"
      style={{ minHeight: '580px' }}
    >
      {/* Skeleton / Placeholder */}
      {(!isLoaded || !shouldLoad) && (
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 rounded-2xl z-10">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-2 border-white/10 border-t-white/60 rounded-full animate-spin" />
            <p className="text-white/40 text-[10px] tracking-[0.2em] uppercase">
              Loading Reel
            </p>
          </div>
        </div>
      )}

      {/* Lazy Loaded Iframe */}
      {shouldLoad && (
        <iframe
          src={embedUrl}
          className={`absolute inset-0 w-full h-full border-none transition-opacity duration-700 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          scrolling="no"
          allow="encrypted-media"
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
        />
      )}
    </div>
  );
};

export function Work() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>('Web Shows');

  const categories = ['Web Shows', 'Music Videos', 'Verticals', 'ADS'];

  const projectsData: Record<string, any[]> = {
    'Web Shows': [
      {
        title: 'Work from hills',
        category: 'zee5 / Hasley India',
        description: 'Series of 6 Ep.',
        link: 'https://youtube.com/playlist?list=PLl_PbZnO2JTcFWNE5RqogLngPDUmF3ZTH&si=kuz7d4HausKuxZXB',
        image: workfromhillsImage.src,
        aspectRatio: 'aspect-video',
      },
      {
        title: 'Dhruv Taara',
        category: 'To Do originals',
        description: '',
        link: 'https://youtube.com/playlist?list=PL85Emobn7q2ymwEAsGaQO7wdPTfQkoF_o&si=bdeDrQbYWNI7CK6T',
        image: '',
        aspectRatio: 'aspect-video',
      },
      {
        title: '9/11',
        category: 'Gaurav Arora',
        description: 'Series of 5 Ep.',
        link: 'https://youtube.com/playlist?list=PLLvDfpMhGw420ax8Z432vHtiI2fEW191O&si=SmY5_AjO5DCTuNFr',
        image: ninetelevenImage.src,
        aspectRatio: 'aspect-video',
      },
      {
        title: 'Boys hostel',
        category: 'Hasley india',
        description: 'Series of 6 Ep.',
        link: 'https://youtube.com/playlist?list=PLl_PbZnO2JTcFQS_Q8S7rkZpAbLInrzKd&si=munpAgwvQuYR9MpF',
        image: boyshostelImage.src,
        aspectRatio: 'aspect-video',
      },
      {
        title: 'Side by side',
        category: 'Hasley india',
        description: 'Series of 5 Ep.',
        link: 'https://youtu.be/J_8EzN47rz8?si=DAfVzcAKms6bbQu7',
        image: 'https://i.ytimg.com/vi/J_8EzN47rz8/hqdefault.jpg',
        aspectRatio: 'aspect-video',
      },
    ],
    'Music Videos': [
      { title: 'Aditya Rikhari – Paaro', category: 'Music', link: 'https://youtu.be/DxsDekHDKXo', image: 'https://i.ytimg.com/vi/DxsDekHDKXo/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Twin Strings – Woh Tum Ho', category: 'Music', link: 'https://youtu.be/o_2zUNUdzNs', image: 'https://i.ytimg.com/vi/o_2zUNUdzNs/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Main Na Jaanu Kyun', category: 'Music', link: 'https://youtu.be/eEGvx1kaw4Q', image: 'https://i.ytimg.com/vi/eEGvx1kaw4Q/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Aditya Rikhari – Humdum', category: 'Music', link: 'https://youtu.be/HEGQOuo66jY', image: 'https://i.ytimg.com/vi/HEGQOuo66jY/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Chai Aur Tum | MC SQUARE', category: 'Music', link: 'https://youtu.be/jhO8rOtIBUM', image: 'https://i.ytimg.com/vi/jhO8rOtIBUM/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Elvish Yadav – Meter Khench Ke', category: 'Music', link: 'https://youtu.be/CRL-kbzVCjw', image: 'https://i.ytimg.com/vi/CRL-kbzVCjw/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Aditya Rikhari – Teri Yaad', category: 'Music', link: 'https://youtu.be/R-sh3kfdHQ4', image: 'https://i.ytimg.com/vi/R-sh3kfdHQ4/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Twin Strings Lounge – Sufiyana Sham', category: 'Music', link: 'https://youtu.be/VlyLyBqNvVE', image: 'https://i.ytimg.com/vi/VlyLyBqNvVE/hqdefault.jpg', aspectRatio: 'aspect-video' },
    ],
    'Verticals': [
      { title: 'Instagram Reel', category: 'Instagram', link: 'https://www.instagram.com/reel/DG28xv1S7NS', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Instagram Reel', category: 'Instagram', link: 'https://www.instagram.com/reel/DFIWDi3N_Cy', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Instagram Reel', category: 'Instagram', link: 'https://www.instagram.com/reel/DPqHZ7TDDMt', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Instagram Reel', category: 'Instagram', link: 'https://www.instagram.com/reel/DA2oXmsygUX', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Havells', link: 'https://www.instagram.com/reel/DP0k84ADEVH', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Havells', link: 'https://www.instagram.com/reel/DPglz4ujHD1', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Havells', link: 'https://www.instagram.com/reel/DPV_2gEjA5l', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Havells', link: 'https://www.instagram.com/reel/DPVdTTXjMFI', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Havells', link: 'https://www.instagram.com/reel/DPQTlsdDBGE', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Havells', link: 'https://www.instagram.com/reel/DPOfo-2jDc6', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Havells', link: 'https://www.instagram.com/reel/DO_Bes1jJp-', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Purav jha', category: 'Purav jha', link: 'https://www.instagram.com/reel/DVljGiPkSyU', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Purav jha', category: 'Purav jha', link: 'https://www.instagram.com/reel/DT-hqFGkQvN', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Purav jha', category: 'Purav jha', link: 'https://www.instagram.com/reel/DNQgb2dMKRw', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Purav jha', category: 'Purav jha', link: 'https://www.instagram.com/reel/DMaUkwsNrgE', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Purav jha', category: 'Purav jha', link: 'https://www.instagram.com/reel/DKraiIePAwL', image: '', aspectRatio: 'aspect-[9/16]' },
    ],
    'ADS': [
      { title: 'Instagram Ad', category: 'Advertisement', link: 'https://www.instagram.com/reel/DDuITIbtTh_/?igsh=MTdvYnR4dWNuZHg3cg==', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Instagram Ad', category: 'Advertisement', link: 'https://www.instagram.com/reel/DDQ9exiTuWc/?igsh=MThyd3N4ZHgwcWNieQ==', image: '', aspectRatio: 'aspect-[9/16]' },
      { title: 'Ulti Copy | Infinity Learn', category: 'Advertisement', link: 'https://youtu.be/9h2bG_DlFKI?si=f_uPDNSODwnoGydq', image: 'https://i.ytimg.com/vi/9h2bG_DlFKI/maxresdefault.jpg', aspectRatio: 'aspect-video' },
    ],
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-black py-24 md:py-40 px-4 sm:px-6 overflow-hidden scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div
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
        </div>

        {/* TABS */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12 sm:mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 text-sm md:text-base tracking-[0.2em] uppercase transition-all duration-300 border ${activeCategory === category
                  ? 'border-white text-white font-bold'
                  : 'border-transparent text-white/50 hover:text-white'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div
          key={activeCategory}
          className={`grid grid-cols-1 ${activeCategory === 'Verticals'
              ? 'sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8'
              : 'sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 lg:gap-16'
            } mb-8`}
        >
          {projectsData[activeCategory].map((project, index) => {
            if (activeCategory === 'Verticals' || (activeCategory === 'ADS' && project.aspectRatio === 'aspect-[9/16]')) {
              const embedUrl = `${project.link.split('?')[0].replace(/\/$/, '')}/embed`;
              return (
                <InstagramEmbed
                  key={`${activeCategory}-${index}`}
                  embedUrl={embedUrl}
                />
              );
            }

            return (
              <a
                key={`${activeCategory}-${index}`}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative ${project.aspectRatio} rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-colors duration-500 block`}
              >
                {/* IMAGE OR FALLBACK */}
                <div className="absolute inset-0 bg-zinc-900 overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-zinc-800 to-black transition-transform duration-700 group-hover:scale-105" />
                  )}

                  {/* Deep Cinematic Gradient */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* PLAY BUTTON (Center) */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black/40 border-[1.5px] border-white/30 backdrop-blur-sm flex items-center justify-center shadow-lg shadow-black/50 transition-all duration-500 group-hover:bg-white group-hover:scale-110">
                    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 ml-1 fill-white transition-colors duration-500 group-hover:fill-black">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                {/* CONTENT */}
                <div
                  className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col justify-end transition-transform duration-500 group-hover:-translate-y-2"
                >
                  <span className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-white/70 mb-2 font-medium">
                    {project.category}
                  </span>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-white leading-tight">
                    {project.title}
                  </h3>
                  {project.description && (
                    <p className="text-white/50 text-xs sm:text-sm mt-2 line-clamp-2">
                      {project.description}
                    </p>
                  )}
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}