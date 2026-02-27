'use client';

import { useEffect, useRef, useState } from 'react';
import shadowcraftLogo from '../images/shadowcraftfilms-logo.jpeg';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Founder', href: '#founder' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;

      setHasScrolled(currentScrollY > 20);

      if (currentScrollY < 20) {
        setIsVisible(true);
      } else if (delta < -10) {
        setIsVisible(true);
      } else if (delta > 10) {
        setIsVisible(false);
      }

      lastScrollY.current = currentScrollY;
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 z-50 w-full transition-transform duration-500 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="bg-black/80 backdrop-blur-md">
        <div className="w-full px-6">
          <div
            className={`flex items-center justify-between py-4 border-b transition-colors duration-300 ${
              hasScrolled ? 'border-white/10' : 'border-transparent'
            }`}
          >
            <a
              href="#home"
              className="flex items-center"
            >
              <img
                src={shadowcraftLogo.src}
                alt="Shadowcraft Films"
                className="h-10 md:h-12 object-contain"
              />
            </a>
            <button
              type="button"
              aria-label="Toggle navigation"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="md:hidden text-white/80 hover:text-white transition-colors"
            >
              <span className="block h-[2px] w-6 bg-current mb-1" />
              <span className="block h-[2px] w-6 bg-current mb-1" />
              <span className="block h-[2px] w-6 bg-current" />
            </button>
            <div className="hidden md:flex items-center gap-12 lg:gap-16">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/70 hover:text-white transition-colors duration-300 text-xs uppercase tracking-[0.3em]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ${
              isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-white/80 hover:text-white transition-colors duration-300 text-xs uppercase tracking-[0.25em]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
