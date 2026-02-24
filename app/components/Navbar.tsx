'use client';

import { useEffect, useRef, useState } from 'react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Trusted', href: '#trusted' },
  { label: 'Founder', href: '#founder' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);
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
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`flex items-center justify-between py-4 border-b transition-colors duration-300 ${
              hasScrolled ? 'border-white/10' : 'border-transparent'
            }`}
          >
            <a
              href="#home"
              className="text-white font-bold tracking-[0.3em] uppercase text-sm md:text-base"
            >
              Shadowcraft Films
            </a>
            <div className="hidden md:flex items-center gap-8">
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
        </div>
      </div>
    </nav>
  );
}
