import { div } from 'motion/react-client';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ScrollToTopOnLoad } from './components/ScrollToTopOnLoad';
import dynamic from 'next/dynamic';

import { Work } from './components/Work';

// Lazy load below-fold components — only downloaded when needed
const About = dynamic(() => import('./components/About').then(mod => ({ default: mod.About })), {
  loading: () => <div className="min-h-[50vh] bg-white" />,
});
const Brands = dynamic(() => import('./components/Brands').then(mod => ({ default: mod.Brands })), {
  loading: () => <div className="min-h-[50vh] bg-black" />,
});
const Team = dynamic(() => import('./components/Team').then(mod => ({ default: mod.Team })), {
  loading: () => <div className="min-h-[50vh] bg-black" />,
});
const WhatWeDo = dynamic(() => import('./components/WhatWeDo').then(mod => ({ default: mod.WhatWeDo })), {
  loading: () => <div className="min-h-[50vh] bg-black" />,
});
const Contact = dynamic(() => import('./components/Contact').then(mod => ({ default: mod.Contact })), {
  loading: () => <div className="min-h-[50vh] bg-black" />,
});
const Footer = dynamic(() => import('./components/Footer').then(mod => ({ default: mod.Footer })), {
  loading: () => <div className="min-h-[30vh] bg-black" />,
});

export default function Home() {
  return (
    // This div clips horizontal overflow without affecting vertical scroll
    // Never use overflow-x-hidden on body/html — it breaks position:sticky
    <div className="scroll-smooth overflow-x-clip">
      <main className="bg-black">
        <ScrollToTopOnLoad />
        <Navbar />
        <Hero />
        <Work />
        <About />
        <WhatWeDo />
        <Brands />
        <Team />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}