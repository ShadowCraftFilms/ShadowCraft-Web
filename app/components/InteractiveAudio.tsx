'use client';

import { useEffect, useRef } from 'react';

export function InteractiveAudio() {
  const tickAudioRef = useRef<HTMLAudioElement | null>(null);

  const lastTickTimeRef = useRef<number>(0);
  const TICK_COOLDOWN = 40; // Small cooldown to prevent audio engine overlap glitches

  useEffect(() => {
    const audio = tickAudioRef.current;
    if (!audio) return;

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

    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('click', handleClick);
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
