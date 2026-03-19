'use client';

import { useEffect, useRef, useCallback } from 'react';

export function ClickSound() {
  const audioPoolRef = useRef<HTMLAudioElement[]>([]);
  const poolIndexRef = useRef(0);

  useEffect(() => {
    const pool: HTMLAudioElement[] = [];
    for (let i = 0; i < 8; i++) { // bigger pool for rapid sounds
      const audio = new Audio('/sound/click.wav');
      audio.volume = 0.1;
      audio.preload = 'auto';
      pool.push(audio);
    }
    audioPoolRef.current = pool;

    return () => {
      pool.forEach(a => { a.pause(); a.src = ''; });
      audioPoolRef.current = [];
    };
  }, []);

  const playClick = useCallback(() => {
    const pool = audioPoolRef.current;
    if (pool.length === 0) return;
    const audio = pool[poolIndexRef.current % pool.length];
    audio.currentTime = 0;
    audio.play().catch(() => {});
    poolIndexRef.current++;
  }, []);

  useEffect(() => {
    const accumulatedDeltaRef = { value: 0 };
    const DELTA_THRESHOLD = 80; 

    const handleWheel = (e: WheelEvent) => {
      accumulatedDeltaRef.value += Math.abs(e.deltaY);

      if (accumulatedDeltaRef.value >= DELTA_THRESHOLD) {
        accumulatedDeltaRef.value = 0; // reset accumulator
        playClick();
      }
    };

    document.addEventListener('mousedown', playClick);
    window.addEventListener('wheel', handleWheel, { passive: true });

    return () => {
      document.removeEventListener('mousedown', playClick);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [playClick]);

  return null;
}