'use client';

import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function About() {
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
      id="about"
      ref={sectionRef}
      className="relative bg-white py-20 md:py-32 px-4 sm:px-6 overflow-hidden scroll-mt-24"
    >

      <div className="max-w-7xl mx-auto relative z-10">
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

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {[
            {
              number: '01',
              title: 'Quality',
              description: 'We deliver work that exceeds expectations. Every frame reflects precision and purpose.',
            },
            {
              number: '02',
              title: 'Expert Team',
              description: 'Driven by passion and experience. A team committed to excellence in every project.',
            },
            {
              number: '03',
              title: 'Innovation',
              description: 'We push creative boundaries. Fresh ideas that turn vision into impact.',
            },
            {
              number: '04',
              title: 'Versatility',
              description: 'From films to commercials, we adapt. Every story told with clarity and style.',
            },
            {
              number: '05',
              title: 'Affordability',
              description: 'Premium production without the premium price. Quality made accessible.',
            },
          ].map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80, scale: 0.8, rotateX: -15 }}
              animate={isVisible ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : { opacity: 0, y: 80, scale: 0.8, rotateX: -15 }}
              transition={{ 
                duration: 0.9, 
                delay: 0.6 + index * 0.15,
                type: "spring",
                stiffness: 100,
                damping: 15
              }}
              whileHover={{ 
                scale: 1.05, 
                y: -12,
                rotateY: 5,
                transition: { duration: 0.4, type: "spring", stiffness: 300 }
              }}
              className="group touch-no-hover relative border-2 border-black/20 p-5 sm:p-6 hover:bg-gradient-to-br hover:from-gray-900 hover:via-slate-700 hover:to-black hover:border-white transition-all duration-500 rounded-xl bg-gradient-to-br from-white to-gray-50 backdrop-blur-sm shadow-[0_10px_40px_rgb(0,0,0,0.15),0_0_0_1px_rgb(0,0,0,0.05)] hover:shadow-[0_25px_70px_rgb(0,0,0,0.35),0_0_30px_rgb(255,255,255,0.1)] before:absolute before:inset-0 before:bg-gradient-to-tr before:from-transparent before:via-white/5 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500 overflow-hidden before:rounded-xl"
              style={{ perspective: '1000px' }}
            >
              {/* Animated shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"
                initial={false}
              />
              
              <div className="relative z-10">
                <motion.div 
                  className="text-5xl sm:text-6xl font-bold text-black/5 group-hover:text-white/10 mb-3 transition-colors duration-500"
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  {value.number}
                </motion.div>
                <h3 className="text-lg font-bold mb-3 text-black group-hover:text-white transition-colors duration-500">
                  {value.title}
                </h3>
                <p className="text-sm text-black/60 group-hover:text-white/70 leading-relaxed transition-colors duration-500">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
