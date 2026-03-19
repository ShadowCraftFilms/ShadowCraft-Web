'use client';

import Image from 'next/image';
import aqualensLogo from '../images/brand-logos/aqualens-logo.png';
import ceatLogo from '../images/brand-logos/ceat-logo.png';
import disneyLogo from '../images/brand-logos/disney-logo.png';
import fnpLogo from '../images/brand-logos/fnp-logo.png';
import jkTyreLogo from '../images/brand-logos/jkTyre-logo.png';
import minitvLogo from '../images/brand-logos/minitv-logo.png';
import netflixLogo from '../images/brand-logos/netflix-logo.png';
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
    { name: 'JK TYRE', logo: jkTyreLogo },
    { name: 'SONY MUSIC', logo: sonymusicLogo },
    { name: 'TWIN STRINGS', logo: twinstringsLogo },
    { name: 'AQUALENS', logo: aqualensLogo },
    { name: 'QAADU', logo: qaaduLogo },
    { name: 'SPRINGTEK', logo: springtekLogo },
    { name: 'SAMSUNG', logo: samsungLogo },
    { name: 'FNP', logo: fnpLogo },
    { name: 'CEAT', logo: ceatLogo },
  ];

  return (
    <section
      id="trusted"
      ref={sectionRef}
      className="relative bg-black py-24 md:py-32 px-4 sm:px-6 overflow-hidden scroll-mt-24"
    >
      {/* Background Image — optimized via Next.js Image instead of raw 3MB PNG in CSS */}
      <Image
        src={trustedByBackground}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
        loading="lazy"
        quality={75}
        placeholder="blur"
      />
      <div className="w-full max-w-none mx-auto relative z-10 px-4 sm:px-8 md:px-12 lg:px-24">

        {/* Header - YouTube Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-12 md:mb-16 flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-3 mb-6 px-4 py-2 bg-red-600/10 rounded-full border border-red-600/20 backdrop-blur-sm">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-red-600 drop-shadow-sm">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            <span className="text-sm font-semibold tracking-widest uppercase text-black">Featured Channel</span>
          </div>

          <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-bold tracking-tighter text-black mb-4 leading-[1.05]">
            TODO ORIGINALS
            <br />
            <span className="text-black/50 font-light text-[clamp(1.8rem,5vw,3.5rem)]">ON YOUTUBE</span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-black/70 max-w-2xl mx-auto mb-10 font-light px-4">
            Dive into our exclusive collection of original short films, web series, and acclaimed cinematic concepts crafted by our visionary team.
          </p>

          <a
            href="https://www.youtube.com/@todooriginalss"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-[#FF0000] text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold uppercase tracking-widest hover:bg-black transition-all duration-500 shadow-[0_10px_30px_rgba(255,0,0,0.3)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:-translate-y-1"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 group-hover:scale-110 transition-transform duration-500">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            Subscribe Now
          </a>
        </motion.div>

        {/* Marquee Container */}
        <div className="w-[100vw] overflow-hidden relative mt-12 py-8 bg-black shadow-2xl left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
          <motion.div
            className="flex flex-nowrap items-center w-max"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ ease: 'linear', duration: 40, repeat: Infinity }}
          >
            {[...brands, ...brands].map((brand, index) => (
              <div
                key={index}
                className="relative flex-shrink-0 w-32 sm:w-40 md:w-48 mx-6 sm:mx-10 md:mx-14 flex items-center justify-center opacity-100 transition-all duration-500"
              >
                <div className="relative w-full aspect-[3/2]">
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    fill
                    sizes="(max-width: 768px) 128px, (max-width: 1024px) 160px, 192px"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </motion.div>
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