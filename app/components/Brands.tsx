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

  // 4x list — animation scrolls exactly 25% (one full set) for seamless loop
  const repeated = [...brands, ...brands, ...brands, ...brands];

  return (
    <section
      id="trusted"
      ref={sectionRef}
      className="relative bg-black py-24 md:py-32 scroll-mt-24"
    >
      {/* Background Image */}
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

      {/* Header */}
      <div className="w-full max-w-none mx-auto relative z-10 px-4 sm:px-8 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-12 md:mb-16 flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-3 mb-6 px-4 py-2 bg-red-600/10 rounded-full border border-red-600/20 backdrop-blur-sm">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-red-600">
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
            Dive into our exclusive collection of original short films, web series, and acclaimed
            cinematic concepts crafted by our visionary team.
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
            to   { transform: translateX(-25%); }
          }
          .marquee-track {
            display: flex;
            flex-wrap: nowrap;
            align-items: center;
            /* max-content so the row never wraps — critical on mobile */
            width: max-content;
            animation: marquee-scroll 5s linear infinite;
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
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  fill
                  sizes="(max-width: 480px) 90px, (max-width: 640px) 110px, (max-width: 1024px) 140px, 200px"
                  className="object-contain"
                />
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