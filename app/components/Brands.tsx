'use client';

import Image from 'next/image';
import aqualensLogo from '../images/brand-logos/aqualens-logo.png';
import ceatLogo from '../images/brand-logos/ceat-logo.png';
import disneyLogo from '../images/brand-logos/disney-logo.png';
import fnpLogo from '../images/brand-logos/fnp-logo.png';
import kukufmLogo from '../images/brand-logos/kukufm-logo.png';
import minitvLogo from '../images/brand-logos/minitv-logo.png';
import netflixLogo from '../images/brand-logos/netflix-logo.png';
import nissanLogo from '../images/brand-logos/nissan-logo.png';
import qaaduLogo from '../images/brand-logos/qaadu-logo.png';
import samsungLogo from '../images/brand-logos/samsung-logo.png';
import sonymusicLogo from '../images/brand-logos/sonymusic-logo.png';
import springtekLogo from '../images/brand-logos/springtek-logo.png';
import tseriesLogo from '../images/brand-logos/tseries-logo.png';
import twinstringsLogo from '../images/brand-logos/twinstrings-logo.png';
import trustedByBackground from '../images/trusted-by-background.png';
import zee5Logo from '../images/brand-logos/zee5-logo.png';
import zeemusicLogo from '../images/brand-logos/zeemusic-logo.png';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function Brands() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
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
          if (touchDevice && sectionRef.current) {
            observer.unobserve(sectionRef.current);
          }
        } else if (!touchDevice) {
          setIsVisible(false);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const brands = [
    { name: 'NETFLIX', logo: netflixLogo },
    { name: 'T-SERIES', logo: tseriesLogo },
    { name: 'ZEE5', logo: zee5Logo },
    { name: 'MINI TV', logo: minitvLogo },
    { name: 'DISNEY+', logo: disneyLogo },
    { name: 'ZEE MUSIC CO.', logo: zeemusicLogo },
    { name: 'SONY MUSIC', logo: sonymusicLogo },
    { name: 'TWIN STRINGS', logo: twinstringsLogo },
    { name: 'KUKU FM', logo: kukufmLogo },
    { name: 'AQUALENS', logo: aqualensLogo },
    { name: 'QAADU', logo: qaaduLogo },
    { name: 'SPRINGTEK', logo: springtekLogo },
    { name: 'SAMSUNG', logo: samsungLogo },
    { name: 'FNP', logo: fnpLogo },
    { name: 'NISSAN', logo: nissanLogo },
    { name: 'CEAT', logo: ceatLogo },
  ];

  return (
    <section
      id="trusted"
      ref={sectionRef}
      className="relative bg-cover bg-center bg-no-repeat py-24 md:py-32 px-4 sm:px-6 overflow-hidden scroll-mt-24"
      style={{ backgroundImage: `url(${trustedByBackground.src})` }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className="text-[clamp(2rem,9vw,6rem)] font-bold tracking-tighter text-black">
            TRUSTED BY
            <br />
            THE BEST
          </h2>
        </motion.div>

        {/* Brand Grid */}
        <div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8"
          style={{ perspective: '1000px' }}
        >
          {brands.map((brand, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') {
                  setHoveredIndex(index);
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') {
                  setHoveredIndex(null);
                }
              }}
              className="relative touch-no-hover aspect-video flex items-center justify-center bg-black border-2 border-black rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.2)] hover:shadow-[0_25px_70px_rgba(0,0,0,0.4)] transition-all duration-500 cursor-pointer overflow-hidden hover:scale-105 hover:-translate-y-2"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Background Slide Effect */}
              <div
                className={`absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-black transform origin-bottom transition-transform duration-500 ${
                  hoveredIndex === index ? 'scale-y-100' : 'scale-y-0'
                }`}
              />

              {/* Content Container */}
              <div className="relative z-10 flex h-full w-full items-center justify-center">
                {/* Brand Name - Visible by default, hidden on hover */}
                <p
                  className={`absolute text-lg sm:text-xl md:text-2xl font-bold tracking-tighter transition-all duration-500 ${
                    hoveredIndex === index
                      ? 'text-white opacity-0 scale-95'
                      : 'text-white opacity-100 scale-100'
                  }`}
                >
                  {brand.name}
                </p>

                {/* Brand Logo - Hidden by default, visible on hover */}
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className={`absolute object-contain p-3 sm:p-4 transition-all duration-500 ${
                    hoveredIndex === index
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-90'
                  }`}
                />
              </div>

              {/* Corner Accents */}
              <div
                className={`absolute top-2 left-2 w-4 h-4 border-l border-t transition-colors duration-500 ${
                  hoveredIndex === index ? 'border-white' : 'border-white/20'
                }`}
              />
              <div
                className={`absolute bottom-2 right-2 w-4 h-4 border-r border-b transition-colors duration-500 ${
                  hoveredIndex === index ? 'border-white' : 'border-white/20'
                }`}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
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



// 'use client'; import Image from 'next/image'; import aqualensLogo from '../images/brand-logos/aqualens-logo.png'; import ceatLogo from '../images/brand-logos/ceat-logo.png'; import disneyLogo from '../images/brand-logos/disney-logo.png'; import fnpLogo from '../images/brand-logos/fnp-logo.png'; import kukufmLogo from '../images/brand-logos/kukufm-logo.png'; import minitvLogo from '../images/brand-logos/minitv-logo.png'; import netflixLogo from '../images/brand-logos/netflix-logo.png'; import nissanLogo from '../images/brand-logos/nissan-logo.png'; import qaaduLogo from '../images/brand-logos/qaadu-logo.png'; import samsungLogo from '../images/brand-logos/samsung-logo.png'; import sonymusicLogo from '../images/brand-logos/sonymusic-logo.png'; import springtekLogo from '../images/brand-logos/springtek-logo.png'; import tseriesLogo from '../images/brand-logos/tseries-logo.png'; import twinstringsLogo from '../images/brand-logos/twinstrings-logo.png'; import trustedByBackground from '../images/trusted-by-background.png'; import zee5Logo from '../images/brand-logos/zee5-logo.png'; import zeemusicLogo from '../images/brand-logos/zeemusic-logo.png'; import { motion } from 'motion/react'; import { useEffect, useRef, useState } from 'react'; export function Brands() { const [hoveredIndex, setHoveredIndex] = useState<number | null>(null); const sectionRef = useRef<HTMLDivElement>(null); const [isVisible, setIsVisible] = useState(false); useEffect(() => { const observer = new IntersectionObserver( ([entry]) => { setIsVisible(entry.isIntersecting); }, { threshold: 0.2 } ); if (sectionRef.current) { observer.observe(sectionRef.current); } return () => observer.disconnect(); }, []); const brands = [ { name: 'NETFLIX', logo: netflixLogo }, { name: 'T-SERIES', logo: tseriesLogo }, { name: 'ZEE5', logo: zee5Logo }, { name: 'MINI TV', logo: minitvLogo }, { name: 'DISNEY+', logo: disneyLogo }, { name: 'ZEE MUSIC CO.', logo: zeemusicLogo }, { name: 'SONY MUSIC', logo: sonymusicLogo }, { name: 'TWIN STRINGS', logo: twinstringsLogo }, { name: 'KUKU FM', logo: kukufmLogo }, { name: 'AQUALENS', logo: aqualensLogo }, { name: 'QAADU', logo: qaaduLogo }, { name: 'SPRINGTEK', logo: springtekLogo }, { name: 'SAMSUNG', logo: samsungLogo }, { name: 'FNP', logo: fnpLogo }, { name: 'NISSAN', logo: nissanLogo }, { name: 'CEAT', logo: ceatLogo }, ]; return ( <section id="trusted" ref={sectionRef} className="relative bg-cover bg-center bg-no-repeat py-32 px-6 overflow-hidden scroll-mt-24" style={{ backgroundImage: url(${trustedByBackground.src}) }} > {/* Decorative Elements */} <div className="absolute top-0 right-0 w-96 h-96 bg-black/5 rounded-full blur-3xl" /> <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/3 rounded-full blur-3xl" /> <div className="max-w-7xl mx-auto"> {/* Header */} <motion.div initial={{ opacity: 0, y: 50 }} animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }} transition={{ duration: 1 }} className="text-center mb-20" > <div className="mb-4 inline-block px-4 py-2 bg-black/10 rounded-lg border border-black/20"> <p className="text-xs tracking-[0.3em] text-black uppercase font-semibold">Partnerships</p> </div> <h2 className="text-[clamp(2.2rem,10vw,6rem)] font-bold leading-[1.1] sm:leading-[1.05] md:leading-none tracking-tighter text-black mb-6"> TRUSTED BY <br /> THE BEST </h2> <div className="w-32 h-1 bg-gradient-to-r from-black/0 via-black to-black/0 mx-auto" /> </motion.div> {/* Brand Grid with Invert Hover Effect */} <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8" style={{ perspective: '1000px' }}> {brands.map((brand, index) => ( <motion.div key={index} initial={{ opacity: 0, scale: 0.8 }} animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }} transition={{ duration: 0.5, delay: index * 0.05 }} onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)} className={ relative aspect-video flex items-center justify-center border-2 transition-all duration-500 cursor-pointer overflow-hidden rounded-lg shadow-md bg-black border-black ${hoveredIndex === index ? 'scale-110 shadow-2xl' : 'scale-100'} } style={{ transformStyle: 'preserve-3d', transform: hoveredIndex === index ? 'translateZ(20px) rotateX(2deg) rotateY(2deg)' : 'translateZ(0px) rotateX(0deg) rotateY(0deg)', }} > {/* Background Slide Effect */} <div className={ absolute inset-0 bg-black transform origin-bottom transition-transform duration-500 ${hoveredIndex === index ? 'scale-y-100' : 'scale-y-0'} } /> <div className="relative z-10 flex h-full w-full items-center justify-center"> <p className={ absolute text-xl md:text-2xl font-bold tracking-tighter transition-all duration-500 ${hoveredIndex === index ? 'text-white opacity-0 scale-95' : 'text-white opacity-100 scale-100'} } > {brand.name} </p> <Image src={brand.logo} alt={brand.name} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className={ absolute object-contain p-2 transition-all duration-500 ${hoveredIndex === index ? 'opacity-100 scale-110' : 'opacity-0 scale-95'} } /> </div> {/* Corner Accents */} <div className={ absolute top-2 left-2 w-4 h-4 border-l border-t transition-colors duration-500 ${hoveredIndex === index ? 'border-white' : 'border-white/20'} } /> <div className={ absolute bottom-2 right-2 w-4 h-4 border-r border-b transition-colors duration-500 ${hoveredIndex === index ? 'border-white' : 'border-white/20'} } /> </motion.div> ))} </div> {/* Bottom Statement */} <motion.div initial={{ opacity: 0 }} animate={isVisible ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: 1, delay: 0.8 }} className="mt-20 text-center" > <p className="text-2xl md:text-3xl font-light text-black/60 italic"> When excellence is the standard, <br /> <span className="font-bold text-black">they choose us.</span> </p> </motion.div> </div> </section> ); }