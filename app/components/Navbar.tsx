'use client';

import { useEffect, useRef, useState } from 'react';
import shadowcraftLogo from '../images/shadowcraftfilms-logo.jpeg';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Founder', href: '#founder' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const isNavigating = useRef(false);

  const handleLinkClick = () => {
    isNavigating.current = true;
    setIsVisible(false);
    setIsMenuOpen(false);
    // Ignore automatic scroll events while the browser jumps/smooth-scrolls to anchor
    setTimeout(() => {
      isNavigating.current = false;
    }, 1000);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;

      if (isNavigating.current) {
        lastScrollY.current = currentScrollY;
        return;
      }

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

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <>
      <div 
        className="fixed top-0 left-0 w-full h-6 z-[60]"
        onMouseEnter={() => setIsVisible(true)}
      />
      <nav
        className={`fixed top-0 left-0 z-50 w-full transition-transform duration-500 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div
        className={`pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
          isMenuOpen ? 'bg-white' : 'bg-black/80 backdrop-blur-md'
        }`}
      >
        <div className="w-full px-4 sm:px-6">
          <div
            className={`flex items-center justify-between py-3 md:py-4 border-b transition-colors duration-300 ${
              hasScrolled ? (isMenuOpen ? 'border-black/10' : 'border-white/10') : 'border-transparent'
            }`}
          >
            <a
              href="#home"
              onClick={handleLinkClick}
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
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-overlay"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className={`md:hidden transition-colors ${
                isMenuOpen ? 'text-black' : 'text-white/80 hover:text-white'
              }`}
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
                  onClick={handleLinkClick}
                  className="text-white/70 hover:text-white transition-colors duration-300 text-xs uppercase tracking-[0.3em]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div
            id="mobile-nav-overlay"
            className={`md:hidden overflow-hidden transition-all duration-300 ${
              isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="py-6 flex flex-col items-center gap-5 text-center">
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="text-black text-lg uppercase tracking-[0.2em] transition-all duration-300 hover:text-black/60"
                  style={{ transitionDelay: isMenuOpen ? `${index * 40}ms` : '0ms' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
    </>
  );
}
