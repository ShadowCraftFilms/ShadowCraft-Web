'use client';

import { useEffect, useRef } from 'react';

export function InteractiveAudio() {
  const tickAudioRef = useRef<HTMLAudioElement | null>(null);

  const lastTickTimeRef = useRef<number>(0);
  const TICK_COOLDOWN = 40; // Small cooldown to prevent audio engine overlap glitches

  useEffect(() => {
    const audio = tickAudioRef.current;
    if (!audio) return;

    let lastScrollY = window.scrollY;

    const playTick = () => {
      const now = Date.now();
      if (now - lastTickTimeRef.current < TICK_COOLDOWN) return;

      if (audio.readyState >= 2) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
        lastTickTimeRef.current = now;
      }
    };

    const handleClick = () => playTick();
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const distance = Math.abs(currentScrollY - lastScrollY);

      // A single mouse wheel notch physically scrolls the page by ~100 pixels.
      // By using a strict distance threshold, we guarantee exactly ONE tick 
      // per wheel notch. This solves the double-tick issue caused by the browser's 
      // smooth-scrolling generating multiple long-lasting scroll events.
      if (distance >= 80) {
        playTick();
        lastScrollY = currentScrollY;
      }
    };

    window.addEventListener('click', handleClick);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <audio
      ref={tickAudioRef}
      src="/sound/tick.wav"
      preload="auto"
      // we can dial down the volume if the tick is too loud globally
      // but without specific requests, we will leave default volume or maybe half.
    />
  );
}
