import { div } from 'motion/react-client';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ScrollToTopOnLoad } from './components/ScrollToTopOnLoad';
import dynamic from 'next/dynamic';

// Lazy load below-fold components — only downloaded when needed
const Work = dynamic(() => import('./components/Work').then(mod => ({ default: mod.Work })), {
  loading: () => <div className="min-h-screen bg-black" />,
});
const About = dynamic(() => import('./components/About').then(mod => ({ default: mod.About })), {
  loading: () => <div className="min-h-[50vh] bg-white" />,
});
const Brands = dynamic(() => import('./components/Brands').then(mod => ({ default: mod.Brands })), {
  loading: () => <div className="min-h-[50vh] bg-black" />,
});
const Team = dynamic(() => import('./components/Team').then(mod => ({ default: mod.Team })), {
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
    <div style={{ overflowX: 'clip' }}>
      <main className="bg-black pt-20 md:pt-20">
        <ScrollToTopOnLoad />
        <Navbar />
        <Hero />
        <Work />
        <About />
        <Brands />
        <Team />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}