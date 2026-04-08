'use client';

import Image from 'next/image';
import aqualensLogo from '../images/brand-logos/aqualens-logo.webp';
import ceatLogo from '../images/brand-logos/ceat-logo.webp';
import disneyLogo from '../images/brand-logos/disney-logo.webp';
import fnpLogo from '../images/brand-logos/fnp-logo.webp';
import jkTyreLogo from '../images/brand-logos/jkTyre-logo.webp';
import minitvLogo from '../images/brand-logos/minitv-logo.webp';
import netflixLogo from '../images/brand-logos/netflix-logo.webp';
import qaaduLogo from '../images/brand-logos/qaadu-logo.webp';
import samsungLogo from '../images/brand-logos/samsung-logo.webp';
import sonymusicLogo from '../images/brand-logos/sonymusic-logo.webp';
import springtekLogo from '../images/brand-logos/springtek-logo.webp';
import tseriesLogo from '../images/brand-logos/tseries-logo.webp';
import twinstringsLogo from '../images/brand-logos/twinstrings-logo.webp';
import zee5Logo from '../images/brand-logos/zee5-logo.webp';
import zeemusicLogo from '../images/brand-logos/zeemusic-logo.webp';
import raymondLogo from '../images/brand-logos/raymond-logo.webp';
import OGBeautyLogo from '../images/brand-logos/OGBeauty-logo.webp';
import spriteLogo from '../images/brand-logos/sprite-logo.webp';
import paradiseBiryaniLogo from '../images/brand-logos/paradisebiryani-logo.webp';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function Brands() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const touchDevice =
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(max-width: 768px)').matches ||
      navigator.maxTouchPoints > 0 ||
      'ontouchstart' in window;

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
    { name: 'SWISS BEAUTY', logo: '/logos/swiss-beauty.svg' },
    { name: 'Blackberry', logo: '/logos/blackberry.svg' },
    { name: 'samsung', logo: '/logos/samsung.svg' },
    { name: 'oppo', logo: '/logos/oppo.svg' },
    { name: 'vivo', logo: '/logos/vivo.svg' },
    { name: 'havells', logo: '/logos/havells.svg' },
    { name: 'Raymond', logo: raymondLogo },
    { name: 'Sprite', logo: spriteLogo },
    { name: 'OGBeauty', logo: OGBeautyLogo },
    { name: 'pradisebiryani', logo: paradiseBiryaniLogo },
    { name: 'NETFLIX', logo: netflixLogo },
    { name: 'T-SERIES', logo: tseriesLogo },
    { name: 'ZEE5', logo: zee5Logo },
    { name: 'MINI TV', logo: minitvLogo },
    { name: 'DISNEY+', logo: disneyLogo },
    { name: 'ZEE MUSIC CO.', logo: zeemusicLogo },
    { name: 'SONY MUSIC', logo: sonymusicLogo },
    { name: 'TWIN STRINGS', logo: twinstringsLogo },
    { name: 'AQUALENS', logo: aqualensLogo },
    { name: 'QAADU', logo: qaaduLogo },
    { name: 'SPRINGTEK', logo: springtekLogo },
    { name: 'SAMSUNG', logo: samsungLogo },
    { name: 'FNP', logo: fnpLogo },
    { name: 'CEAT', logo: ceatLogo },
  ];

  // Duplicate sets to match -250% scroll for seamless loop
  const repeated = [...brands, ...brands, ...brands, ...brands];

  return (
    <section
      id="trusted"
      ref={sectionRef}
      className="relative bg-white pt-0 pb-20 flex flex-col justify-center min-h-screen"
    >

      {/* Header */}
      <div className="w-full max-w-none mx-auto relative z-10 px-4 sm:px-8 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-12 md:mb-16 flex flex-col items-center"
        >
          {/* <div className="inline-flex items-center gap-3 mb-6 px-4 py-2 bg-red-600/10 rounded-full border border-red-600/20 backdrop-blur-sm">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-red-600">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            <span className="text-sm font-semibold tracking-widest uppercase text-black">Featured Channel</span>
          </div> */}


          <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-bold tracking-tighter text-black mt-14 mb-4 leading-[1.05]">
            TODO ORIGINALS
            <br />
            <span className="text-black/50 font-light text-[clamp(1.8rem,5vw,3.5rem)]">ON YOUTUBE</span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-black/70 max-w-2xl mx-auto mb-10 font-light px-4">
            To Do Originals is our creative space to produce series and short films that come from pure storytelling instinct.<br />
            <br />
            Open for collaborations with brands who believe in real, meaningful content.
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
      </div>

      {/* ── Marquee ── */}
      <div className="relative z-10 w-full bg-black mt-12" style={{ overflow: 'hidden' }}>
        <style>{`
          @keyframes marquee-scroll {
            from { transform: translateX(0); }
            to   { transform: translateX(-250%); }
          }
          .marquee-track {
            display: flex;
            flex-wrap: nowrap;
            align-items: center;
            /* max-content so the row never wraps — critical on mobile */
            width: max-content;
            animation: marquee-scroll 6s linear infinite;
            pointer-events: none;
            /* GPU compositing — prevents jank on mobile */
            will-change: transform;
            backface-visibility: hidden;
            -webkit-backface-visibility: hidden;
          }
          @media (min-width: 768px) {
            .marquee-track { animation-duration: 25s; }
          }

          /* Logo slot — responsive sizing via media queries */
          .marquee-item {
            flex-shrink: 0;
            position: relative;
            /* Mobile: small enough to show 3-4 logos at once */
            width: 90px;
            height: 50px;
            margin: 0 16px;
          }
          @media (min-width: 480px) {
            .marquee-item { width: 110px; height: 60px; margin: 0 20px; }
          }
          @media (min-width: 640px) {
            .marquee-item { width: 140px; height: 72px; margin: 0 28px; }
          }
          @media (min-width: 1024px) {
            .marquee-item { width: 200px; height: 100px; margin: 0 40px; }
          }

          /* Strip padding via pseudo element so overflow:hidden doesn't clip logos */
          .marquee-strip {
            padding: 28px 0;
          }
          @media (min-width: 768px) {
            .marquee-strip { padding: 36px 0; }
          }
        `}</style>

        <div className="marquee-strip">
          <div className="marquee-track">
            {repeated.map((brand, index) => (
              <div key={index} className="marquee-item">
                {typeof brand.logo === 'string' ? (
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="w-full h-full object-contain opacity-70 hover:opacity-100 transition duration-300 invert brightness-200"
                  />
                ) : (
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    fill
                    sizes="(max-width: 480px) 90px, (max-width: 640px) 110px, (max-width: 1024px) 140px, 200px"
                    className="object-contain"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Statement */}
      <div className="relative z-10 px-4 sm:px-8 md:px-12 lg:px-24">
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