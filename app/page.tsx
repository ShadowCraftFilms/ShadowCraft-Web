import { Hero } from './components/Hero';
import { About } from './components/About';
import { Work } from './components/Work';
import { Brands } from './components/Brands';
import { Team } from './components/Team';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollToTopOnLoad } from './components/ScrollToTopOnLoad';

export default function Home() {
  return (
    <main className="bg-black pt-20 md:pt-20 overflow-x-hidden">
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
  );
}
