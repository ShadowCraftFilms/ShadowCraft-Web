'use client';

import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const stats = [
    { value: '1B+', label: 'Views' },
    { value: '100+', label: 'Happy Clients' },
    { value: '500+', label: 'Projects' },
  ];

  const values = [
    {
      title: 'Impact',
      description: 'We create visuals that not only look premium but also perform. Every frame is designed to connect with the audience and deliver real results.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
        </svg>
      ),
    },
    {
      title: 'Experience',
      description: 'Backed by 13+ years of industry experience, we have worked across platforms and scales, understanding what truly works.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
        </svg>
      ),
    },
    {
      title: 'Emotion',
      description: 'We don’t just create content, we build connection. Every project is crafted to make people feel and respond.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
        </svg>
      ),
    },
    {
      title: 'Flexibility',
      description: 'From startups to established brands, we adapt to your vision, scale, and goals without compromising quality.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
        </svg>
      ),
    },
    {
      title: 'Value',
      description: 'Premium storytelling within your budget. We make sure every investment delivers its maximum potential.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
        </svg>
      ),
    },
  ];

  useEffect(() => {
    const touchDevice =
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(max-width: 768px)').matches ||
      navigator.maxTouchPoints > 0 ||
      'ontouchstart' in window;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (touchDevice && sectionRef.current) observer.unobserve(sectionRef.current);
        } else if (!touchDevice) {
          setIsVisible(false);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-white pt-12 lg:pt-16 pb-16 px-4 sm:px-6 overflow-hidden min-h-screen"
    >
      <div className="w-full max-w-none mx-auto relative z-10 px-4 sm:px-8 md:px-12 lg:px-24">

        {/* ── About Shadowcraft ── */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-10 mb-6 md:mb-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="order-2 md:order-1 space-y-3 lg:space-y-4 max-w-xl"
          >
            <p className="text-base sm:text-lg text-black/80 leading-[1.9] tracking-tight">
              Shadowcraft Films was built with a simple belief that cinema should not be limited by budgets. It
              should be felt, experienced, and lived through every frame.
              We exist to bring real vision to life through visuals that are honest, natural, and emotionally
              driven. Whether it is a brand film, music video, or digital content, our focus is not just on how it
              looks, but on how it makes people feel.
            </p>
            <p className="text-base sm:text-lg text-black/80 leading-[1.9] tracking-tight">
              In just two years, Shadowcraft has grown on the strength of over 13 years of its founder’s
              experience, working across YouTube, television, OTT, and large-scale productions. From phone
              screens to cinematic formats, the journey has shaped a deep understanding of storytelling
              across every medium.
            </p>
            <p className="text-base sm:text-lg text-black/80 leading-[1.9] tracking-tight">
              What sets us apart is our ability to deliver minimal yet premium visuals, crafted with intention,
              care, and loyalty towards every project we take on.
              Shadowcraft Films is for those who believe in their vision but often do not find the right
              execution within their budget.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="order-1 md:order-2 flex justify-start md:justify-end"
          >
            <h2 className="text-[clamp(2.5rem,6vw,4rem)] font-bold leading-[1.05] tracking-tighter text-black text-left md:text-right">
              ABOUT<br />SHADOWCRAFT<br />FILMS
            </h2>
          </motion.div>
        </div>

        {/* ── Stats Cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-black/10 mb-10 md:mb-12">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-black overflow-hidden cursor-default p-4 lg:p-6 flex flex-col justify-between"
            >
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-0" />
              <div className="relative z-10">
                <p className="text-[clamp(2rem,4vw,3.5rem)] font-black tracking-tighter leading-none text-white group-hover:text-black transition-colors duration-300 mb-2">
                  {s.value}
                </p>
                <div className="h-px bg-white/20 group-hover:bg-black/15 w-8 group-hover:w-16 transition-all duration-500 mb-3" />
                <p className="text-xs sm:text-sm tracking-widest uppercase font-semibold text-white/50 group-hover:text-black/50 transition-colors duration-300">
                  {s.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Manifesto ── */}
        <div className="grid md:grid-cols-2 gap-16 mb-32 items-start">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
          >
            <h2 className="text-[clamp(1.8rem,6vw,3.5rem)] font-bold leading-[1.1] tracking-tighter text-black">
              OUR<br />MANIFESTO
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="flex flex-col md:pl-12 pt-2"
          >
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed text-black/90 mb-4 sm:mb-6">
              Cinema, for us, is not just storytelling.<br />
              <span className="font-bold text-xl sm:text-xl md:text-2xl lg:text-3xl">It is a new beginning, every single day.</span>
            </p>
            {/* <p className="text-base sm:text-lg text-black/60 leading-relaxed">
              We believe that cinema is not just about capturing moments — it's about
              creating emotions, building worlds, and leaving legacies. Our approach
              is ruthlessly creative, meticulously crafted, and unapologetically bold.
            </p> */}
          </motion.div>
        </div>

        {/* ── Values Cards — uniform 5-card grid ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 md:mt-32"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-black/30 mb-8 font-semibold">
            What we stand for
          </p>

          {/*
            grid-cols-2 on sm (2 cards per row → 2+2+1)
            grid-cols-5 on lg (all 5 in one row, equal width)
          */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-black/10">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{
                  duration: 0.6,
                  delay: 0.3 + i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative bg-white overflow-hidden cursor-default flex flex-col p-7 md:p-8"
              >
                {/* Hover fill */}
                <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-0" />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon */}
                  <div className="mb-5 text-black group-hover:text-white transition-colors duration-300 flex-shrink-0">
                    {v.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold tracking-tight text-black group-hover:text-white transition-colors duration-300 mb-3 flex-shrink-0">
                    {v.title}
                  </h3>

                  {/* Divider */}
                  <div className="h-px bg-black/15 group-hover:bg-white/25 w-8 group-hover:w-14 transition-all duration-500 mb-4 flex-shrink-0" />

                  {/* Description */}
                  <p className="text-xs leading-[1.85] text-black/50 group-hover:text-white/55 transition-colors duration-300">
                    {v.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}