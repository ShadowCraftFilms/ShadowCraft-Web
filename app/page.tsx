import { Hero } from './components/Hero';
import { About } from './components/About';
import { Work } from './components/Work';
import { Brands } from './components/Brands';
import { Team } from './components/Team';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';

export default function Home() {
  return (
    <main className="bg-black pt-20">
      <Navbar />
      <Hero />
      <About />
      <Work />
      <Brands />
      <Team />
      <Contact />
      <Footer />
    </main>
  );
}
