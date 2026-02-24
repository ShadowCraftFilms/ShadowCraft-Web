'use client';

import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export function Contact() {
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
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
    <section ref={sectionRef} className="relative bg-black py-32 px-6 overflow-hidden">
      {/* Dramatic Light Leak */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1/2 bg-gradient-radial from-white/5 to-transparent blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Final Frame Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <div className="inline-block mb-8 px-6 py-2 border border-white/20">
            <p className="text-white/40 text-xs tracking-[0.4em] uppercase">
              The Final Frame
            </p>
          </div>
          <h2 className="text-[10vw] md:text-[7vw] font-bold leading-[0.9] tracking-tighter text-white mb-8">
            LET'S CREATE
            <br />
            SOMETHING
            <br />
            <span className="text-transparent stroke-text">LEGENDARY</span>
          </h2>
          <p className="text-xl md:text-2xl text-white/60 font-light max-w-2xl mx-auto">
            Every masterpiece begins with a conversation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-20">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <form className="space-y-8">
              {/* Name Field */}
              <div className="relative">
                <label
                  htmlFor="name"
                  className={`
                    absolute left-0 transition-all duration-300 pointer-events-none
                    ${
                      focusedField === 'name'
                        ? '-top-6 text-xs text-white'
                        : 'top-4 text-base text-white/40'
                    }
                  `}
                >
                  YOUR NAME
                </label>
                <input
                  type="text"
                  id="name"
                  onFocus={() => setFocusedField('name')}
                  onBlur={(e) => !e.target.value && setFocusedField(null)}
                  className={`
                    w-full bg-transparent border-b-2 py-4 text-white outline-none transition-all duration-300
                    ${
                      focusedField === 'name'
                        ? 'border-white shadow-[0_4px_20px_rgba(255,255,255,0.1)]'
                        : 'border-white/20'
                    }
                  `}
                />
              </div>

              {/* Email Field */}
              <div className="relative">
                <label
                  htmlFor="email"
                  className={`
                    absolute left-0 transition-all duration-300 pointer-events-none
                    ${
                      focusedField === 'email'
                        ? '-top-6 text-xs text-white'
                        : 'top-4 text-base text-white/40'
                    }
                  `}
                >
                  YOUR EMAIL
                </label>
                <input
                  type="email"
                  id="email"
                  onFocus={() => setFocusedField('email')}
                  onBlur={(e) => !e.target.value && setFocusedField(null)}
                  className={`
                    w-full bg-transparent border-b-2 py-4 text-white outline-none transition-all duration-300
                    ${
                      focusedField === 'email'
                        ? 'border-white shadow-[0_4px_20px_rgba(255,255,255,0.1)]'
                        : 'border-white/20'
                    }
                  `}
                />
              </div>

              {/* Project Field */}
              <div className="relative">
                <label
                  htmlFor="project"
                  className={`
                    absolute left-0 transition-all duration-300 pointer-events-none
                    ${
                      focusedField === 'project'
                        ? '-top-6 text-xs text-white'
                        : 'top-4 text-base text-white/40'
                    }
                  `}
                >
                  PROJECT TYPE
                </label>
                <input
                  type="text"
                  id="project"
                  onFocus={() => setFocusedField('project')}
                  onBlur={(e) => !e.target.value && setFocusedField(null)}
                  className={`
                    w-full bg-transparent border-b-2 py-4 text-white outline-none transition-all duration-300
                    ${
                      focusedField === 'project'
                        ? 'border-white shadow-[0_4px_20px_rgba(255,255,255,0.1)]'
                        : 'border-white/20'
                    }
                  `}
                />
              </div>

              {/* Message Field */}
              <div className="relative">
                <label
                  htmlFor="message"
                  className={`
                    absolute left-0 transition-all duration-300 pointer-events-none
                    ${
                      focusedField === 'message'
                        ? '-top-6 text-xs text-white'
                        : 'top-4 text-base text-white/40'
                    }
                  `}
                >
                  YOUR VISION
                </label>
                <textarea
                  id="message"
                  rows={4}
                  onFocus={() => setFocusedField('message')}
                  onBlur={(e) => !e.target.value && setFocusedField(null)}
                  className={`
                    w-full bg-transparent border-b-2 py-4 text-white outline-none resize-none transition-all duration-300
                    ${
                      focusedField === 'message'
                        ? 'border-white shadow-[0_4px_20px_rgba(255,255,255,0.1)]'
                        : 'border-white/20'
                    }
                  `}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="group relative w-full md:w-auto px-12 py-4 border-2 border-white text-white uppercase tracking-[0.2em] text-sm overflow-hidden transition-all duration-500 hover:text-black"
              >
                <span className="relative z-10">Send Message</span>
                <div className="absolute inset-0 bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex flex-col justify-center"
          >
            <div className="space-y-12">
              {/* Email */}
              <div className="group">
                <div className="flex items-start gap-4 mb-3">
                  <Mail className="w-6 h-6 text-white/40 group-hover:text-white transition-colors duration-300" />
                  <div>
                    <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-2">
                      Email
                    </p>
                    <a
                      href="mailto:hello@filmhouse.com"
                      className="text-xl md:text-2xl text-white hover:text-white/60 transition-colors duration-300"
                    >
                      hello@filmhouse.com
                    </a>
                  </div>
                </div>
                <div className="h-[1px] bg-white/10 group-hover:bg-white/30 transition-colors duration-300" />
              </div>

              {/* Phone */}
              <div className="group">
                <div className="flex items-start gap-4 mb-3">
                  <Phone className="w-6 h-6 text-white/40 group-hover:text-white transition-colors duration-300" />
                  <div>
                    <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-2">
                      Phone
                    </p>
                    <a
                      href="tel:+1234567890"
                      className="text-xl md:text-2xl text-white hover:text-white/60 transition-colors duration-300"
                    >
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>
                <div className="h-[1px] bg-white/10 group-hover:bg-white/30 transition-colors duration-300" />
              </div>

              {/* Location */}
              <div className="group">
                <div className="flex items-start gap-4 mb-3">
                  <MapPin className="w-6 h-6 text-white/40 group-hover:text-white transition-colors duration-300" />
                  <div>
                    <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-2">
                      Studio
                    </p>
                    <p className="text-xl md:text-2xl text-white">
                      Los Angeles, CA
                      <br />
                      <span className="text-lg text-white/60">90028</span>
                    </p>
                  </div>
                </div>
                <div className="h-[1px] bg-white/10 group-hover:bg-white/30 transition-colors duration-300" />
              </div>
            </div>

            {/* Quote */}
            <div className="mt-16 pt-16 border-t border-white/10">
              <blockquote className="text-2xl md:text-3xl font-light text-white/80 italic leading-relaxed">
                "Great stories deserve great execution."
              </blockquote>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
