'use client';

import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Instagram, Linkedin } from 'lucide-react';

export function Contact() {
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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-gradient-to-b from-black via-black/95 to-black pt-16 md:pt-24 pb-20 px-4 sm:px-6 overflow-hidden min-h-screen"
    >
      {/* Dramatic Light Leaks */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-2/3 bg-gradient-radial from-white/10 to-transparent blur-3xl opacity-40" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-white/3 rounded-full blur-3xl" />

      <div className="w-full max-w-none mx-auto relative z-10 px-4 sm:px-8 md:px-12 lg:px-24">
        {/* Final Frame Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1 }}
          className="text-center mb-12 md:mb-20"
        >
          {/* <div className="inline-block mb-8 px-6 py-2 bg-white/10 border border-white/30 rounded-lg">
            <p className="text-white text-xs tracking-[0.4em] uppercase font-semibold">
              The Final Frame
            </p>
          </div> */}
          <h2 className="text-[clamp(2rem,5.5vw,5rem)] font-bold leading-[1.02] sm:leading-[0.95] md:leading-[0.9] tracking-tight md:tracking-tighter text-white mb-6 md:mb-8">
            LET'S CREATE
            <br />
            SOMETHING MEANINGFUL
            <br />
            <span className="text-[clamp(2rem,5.5vw,5rem)] font-bold leading-[1.02] sm:leading-[0.95] md:leading-[0.9] tracking-tight md:tracking-tighter text-white mb-6 md:mb-8">TOGETHER</span>
          </h2>
          <p className="text-base sm:text-lg md:text-2xl text-white/60 font-light max-w-2xl mx-auto">
            Connect with us.
          </p>
        </motion.div>

        <div className="flex justify-center">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex w-full max-w-4xl flex-col justify-center bg-gradient-to-br from-white/5 to-white/0 p-6 sm:p-8 md:p-12 rounded-xl border border-white/10 backdrop-blur-sm"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-x-16 md:gap-y-12">
              {/* Email */}
              <div className="group">
                <div className="flex items-start gap-4 mb-3">
                  <Mail className="w-6 h-6 text-white/40 group-hover:text-white transition-colors duration-300" />
                  <div>
                    <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-2">
                      Email
                    </p>
                    <a
                      href="Nitin@shadowcraftfilms.com"
                      className="text-lg sm:text-xl md:text-2xl text-white hover:text-white/60 transition-colors duration-300"
                    >
                      Nitin@shadowcraftfilms.com
                    </a>
                  </div>
                </div>
                <div className="h-[1px] bg-white/10 group-hover:bg-white/30 transition-colors duration-300" />
              </div>

              {/* Phone */}
              <div className="group">
                <div className="flex items-start gap-4 mb-3">
                  <Phone className="w-6 h-6 text-white/40 group-hover:text-white transition-colors duration-300" />
                  <div>
                    <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-2">
                      Phone
                    </p>
                    <div className="space-y-2">
                      <a
                        href="tel:+918800563203"
                        className="block text-lg sm:text-xl md:text-2xl text-white hover:text-white/60 transition-colors duration-300"
                      >
                        +91 88005 63203
                      </a>
                      <a
                        href="tel:+917503399203"
                        className="block text-lg sm:text-xl md:text-2xl text-white hover:text-white/60 transition-colors duration-300"
                      >
                        +91 75033 99203
                      </a>
                    </div>
                  </div>
                </div>
                <div className="h-[1px] bg-white/10 group-hover:bg-white/30 transition-colors duration-300" />
              </div>

              {/* Location */}
              <div className="group">
                <div className="flex items-start gap-4 mb-3">
                  <MapPin className="w-6 h-6 text-white/40 group-hover:text-white transition-colors duration-300" />
                  <div>
                    <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-2">
                      Studio
                    </p>
                    <p className="text-lg sm:text-xl md:text-2xl text-white">
                      Delhi, NCR
                      <br />
                    </p>
                  </div>
                </div>
                <div className="h-[1px] bg-white/10 group-hover:bg-white/30 transition-colors duration-300" />
              </div>

              {/* Social */}
              <div className="group">
                <div className="flex items-start gap-4 mb-3">
                  <Instagram className="w-6 h-6 text-white/40 group-hover:text-white transition-colors duration-300" />
                  <div>
                    <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-2">
                      Social
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href="https://www.instagram.com/nitingoyalcam"
                        aria-label="Instagram"
                        className="group/social p-3 border border-white/20 hover:border-white hover:bg-white transition-all duration-300"
                        rel="noreferrer"
                        target="_blank"
                      >
                        <Instagram className="w-5 h-5 text-white group-hover/social:text-black transition-colors duration-300" />
                      </a>
                      <a
                        href="https://m.imdb.com/name/nm12678088/"
                        aria-label="IMDb"
                        className="group/social p-3 border border-white/20 hover:border-white hover:bg-white transition-all duration-300"
                        rel="noreferrer"
                        target="_blank"
                      >
                        <span className="text-sm font-semibold tracking-wide text-white group-hover/social:text-black transition-colors duration-300">
                          IMDb
                        </span>
                      </a>
                      <a
                        href="https://www.linkedin.com/in/nitingoyalcam/"
                        aria-label="LinkedIn"
                        className="group/social p-3 border border-white/20 hover:border-white hover:bg-white transition-all duration-300"
                        rel="noreferrer"
                        target="_blank"
                      >
                        <Linkedin className="w-5 h-5 text-white group-hover/social:text-black transition-colors duration-300" />
                      </a>
                    </div>
                  </div>
                </div>
                {/* <div className="h-[1px] bg-white/10 group-hover:bg-white/30 transition-colors duration-300" /> */}
              </div>
            </div>

            {/* Quote */}
            {/* <div className="mt-12 md:mt-16 pt-12 md:pt-16 border-t border-white/10">
              <blockquote className="text-xl sm:text-2xl md:text-3xl font-light text-white/80 italic leading-relaxed">
                "Great stories deserve great execution."
              </blockquote>
            </div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
