'use client';

import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const values = [
    { title: 'Quality', description: 'We deliver work that exceeds expectations. Every frame reflects precision and purpose.', pos: 'top-[10%] left-[5%] md:top-[15%] md:left-[15%]' },
    { title: 'Expert Team', description: 'Driven by passion and experience. A team committed to excellence in every project.', pos: 'top-[35%] right-[5%] md:top-[25%] md:right-[20%]' },
    { title: 'Innovation', description: 'We push creative boundaries. Fresh ideas that turn vision into impact.', pos: 'top-[50%] left-[5%] md:top-[50%] md:left-[10%]' },
    { title: 'Versatility', description: 'From films to commercials, we adapt. Every story told with clarity and style.', pos: 'bottom-[25%] right-[5%] md:bottom-[30%] md:right-[15%]' },
    { title: 'Affordability', description: 'Premium production without the premium price. Quality made accessible.', pos: 'bottom-[8%] left-[10%] md:bottom-[10%] md:left-[40%]' },
  ];

  useEffect(() => {
    if (isHovering) return;
    const t = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % values.length);
    }, 4000);
    return () => clearInterval(t);
  }, [isHovering, values.length]);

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
      id="about"
      ref={sectionRef}
      className="relative bg-white py-20 md:py-32 px-4 sm:px-6 overflow-hidden scroll-mt-24"
    >

      <div className="w-full max-w-none mx-auto relative z-10 px-4 sm:px-8 md:px-12 lg:px-24">
        {/* About Shadowcraft Section */}
        {/* About Shadowcraft — Inverted Manifesto Style */}
        <div className="grid md:grid-cols-2 gap-16 mb-32 items-start">

          {/* LEFT — Content */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="order-2 md:order-1 space-y-8 max-w-xl"
          >
            <p className="text-base sm:text-lg text-black/80 leading-[1.9] tracking-tight">
              We are the ultimate production house, Shadowcraft Films, and we are officially live.
              With over 11 years of experience in producing digital content, we specialize in delivering exceptional visual storytelling.
            </p>

            <p className="text-base sm:text-lg text-black/80 leading-[1.9] tracking-tight">
              We create content for YouTubers and influencers, build powerful digital presences
              for brands, and craft narratives through feature films and original series.
            </p>

            <p className="text-base sm:text-lg text-black/60 leading-[1.9] tracking-tight border-black/10">
              Storytelling is at the heart of everything we do. But what sets us apart is our
              commitment to transforming everyday content into a cinematic experience —
              one that is immersive, intentional, and accessible.
            </p>
          </motion.div>

          {/* RIGHT — Heading */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="order-1 md:order-2 flex justify-start md:justify-end"
          >
            <h2 className="text-[clamp(2rem,8vw,4rem)] font-bold leading-[1.05] tracking-tighter text-black text-left md:text-right">
              ABOUT<br />SHADOWCRAFT<br />FILMS
            </h2>
          </motion.div>

        </div>

        {/* Manifesto Header */}
        <div className="grid md:grid-cols-2 gap-16 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
          >


            <h2 className="text-[clamp(1.8rem,6vw,3.5rem)] font-bold leading-[1.1] tracking-tighter text-black mb-8">
              OUR<br /> MANIFESTO
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="flex flex-col justify-end"
          >
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed text-black/90 mb-4 sm:mb-6">
              Every frame is a
              <br />
              <span className="font-bold italic">statement.</span>
            </p>
            <p className="text-base sm:text-lg text-black/60 leading-relaxed">
              We believe that cinema is not just about capturing moments—it's about
              creating emotions, building worlds, and leaving legacies. Our approach
              is ruthlessly creative, meticulously crafted, and unapologetically bold.
            </p>
          </motion.div>
        </div>

        {/* Asymmetrical Quote Block
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="relative mb-32 bg-gradient-to-br from-black via-black to-black/95 p-12 md:p-20 -mx-6 md:mx-0 md:-mr-20 border border-white/10 shadow-2xl"
        >
          <div className="absolute top-0 left-0 text-[20vw] md:text-[15vw] font-bold text-white/5 leading-none">
            "
          </div>
          <blockquote className="relative z-10 text-[clamp(1.5rem,6vw,4rem)] font-light text-white leading-tight max-w-4xl">
            Film is not about what you see.
            <br />
            It's about what you
            <span className="font-bold italic"> feel.</span>
          </blockquote>
          <p className="mt-8 text-white/60 text-lg tracking-[0.2em] uppercase">
            — Our Philosophy
          </p>
        </motion.div> */}

        {/* Interactive Constellation Showcase */}
        <div 
          className="relative w-full h-[80vh] min-h-[500px] max-h-[800px] mt-20 md:mt-32 rounded-3xl overflow-hidden bg-black flex items-center justify-center p-6 border border-white/10"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* Abstract floating background elements for cinematic feel */}
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.15)_0%,transparent_70%)]" />

          {/* The 5 words scattered */}
          {values.map((v, i) => {
            const isActive = activeIndex === i;
            return (
              <div 
                 key={v.title}
                 className={`absolute ${v.pos} z-20 cursor-pointer transition-transform duration-700 ease-out p-2 md:p-4 ${isActive ? 'scale-110 md:scale-125' : 'scale-75 md:scale-100 opacity-20 hover:opacity-60'}`}
                 onMouseEnter={() => setActiveIndex(i)}
                 onClick={() => setActiveIndex(i)}
              >
                <motion.div
                   animate={{
                      y: isActive ? [0, -8, 0] : [0, 8, 0],
                      x: isActive ? [0, 4, 0] : [0, -4, 0]
                   }}
                   transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
                >
                  <span className="text-[1.2rem] sm:text-2xl md:text-5xl font-black uppercase tracking-tighter text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] whitespace-nowrap">
                    {v.title}
                  </span>
                </motion.div>
              </div>
            )
          })}

          {/* Central Display for the Description */}
          <div className="relative z-10 w-full max-w-lg text-center pointer-events-none mt-[20vh] md:mt-0">
             <AnimatePresence mode="wait">
                <motion.div
                   key={activeIndex}
                   initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                   animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                   exit={{ opacity: 0, y: -30, filter: 'blur(10px)' }}
                   transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                   className="bg-black/40 backdrop-blur-xl p-6 md:p-10 rounded-2xl border border-white/5 shadow-2xl mx-auto"
                >
                   <h4 className="text-white/50 text-xs md:text-sm tracking-[0.4em] uppercase mb-4 font-semibold">{values[activeIndex].title}</h4>
                   <p className="text-lg md:text-2xl font-light text-white leading-[1.8]">
                     {values[activeIndex].description}
                   </p>
                </motion.div>
             </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
