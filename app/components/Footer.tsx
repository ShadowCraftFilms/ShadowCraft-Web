'use client';

import { Instagram, Linkedin, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import shadowcraftLogo from '../images/shadowcraftfilms-logo.jpeg';

export function Footer() {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const touchDevice =
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(max-width: 768px)').matches ||
      navigator.maxTouchPoints > 0 ||
      'ontouchstart' in window;
    setIsTouch(touchDevice);
  }, []);

  return (
    <footer className="relative bg-gradient-to-b from-black via-black/98 to-black border-t border-white/10 py-16 md:py-20 px-4 sm:px-6">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/3 rounded-full blur-3xl" />

      <div className="w-full max-w-none mx-auto relative z-10 px-4 sm:px-8 md:px-12 lg:px-24">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-10 md:gap-16 mb-16 md:mb-20">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: isTouch }}
            className="md:col-span-2"
          >
            <Image
              src={shadowcraftLogo}
              alt="Shadowcraft Films"
              className="h-12 sm:h-16 md:h-20 w-auto object-contain mb-6"
              width={200}
              height={80}
              loading="lazy"
            />
            <p className="text-white/70 leading-relaxed max-w-md font-light text-sm sm:text-base">
              Crafting cinematic excellence since 2014. Every frame tells a story,
              every story becomes a legacy.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: isTouch }}
          >
            <h4 className="text-white/40 text-xs tracking-[0.3em] uppercase mb-8 font-semibold">Navigation</h4>
            <ul className="space-y-4">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About', href: '#about' },
                { label: 'Work', href: '#work' },
                { label: 'Founder', href: '#founder' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-white transition-all duration-300 flex items-center gap-2 group text-base font-light"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: isTouch }}
          >
            <h4 className="text-white/40 text-xs tracking-[0.3em] uppercase mb-8 font-semibold">Connect</h4>
            <div className="flex flex-wrap gap-4">
              {[
                {
                  Icon: Instagram,
                  label: 'Instagram',
                  href: 'https://www.instagram.com/shadowcraftfilms/',
                },
                {
                  Icon: Linkedin,
                  label: 'LinkedIn',
                  href: 'https://www.linkedin.com/in/nitingoyalcam/',
                },
              ].map(({ Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="group relative p-3 border border-white/20 hover:border-white hover:bg-white transition-all duration-300 rounded-lg hover:shadow-xl hover:shadow-white/30"
                  rel="noreferrer"
                  target="_blank"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-5 h-5 text-white group-hover:text-black transition-colors duration-300" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-gradient-to-r from-white/0 via-white/10 to-white/0 mb-12" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
          <p className="text-white/50 text-xs sm:text-sm font-light">
            © {new Date().getFullYear()} Shadowcraft Films. All rights reserved.
          </p>

          <div className="flex gap-6 sm:gap-10">
            <a
              href="#"
              className="text-white/50 hover:text-white text-xs sm:text-sm transition-colors duration-300 font-light"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-white/50 hover:text-white text-xs sm:text-sm transition-colors duration-300 font-light"
            >
              Terms of Service
            </a>
          </div>
        </div>

        {/* Final Statement */}
        <div className="mt-12 md:mt-16 text-center">
          <p className="text-white/20 text-[0.6rem] sm:text-xs tracking-[0.4em] sm:tracking-[0.5em] uppercase font-light">
            Cinema is Forever
          </p>
        </div>
      </div>
    </footer>
  );
}