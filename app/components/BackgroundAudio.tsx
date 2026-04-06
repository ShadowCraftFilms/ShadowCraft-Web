'use client';

import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

// SET THE DESIRED BACKGROUND VOLUME HERE (0.00 to 1.00)
// e.g., 0.05 is 5% volume, 0.15 is 15% volume
const DEFAULT_VOLUME = 0.01;

export function BackgroundAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = DEFAULT_VOLUME;

    // Handle visibility layout changes to pause audio when tab is inactive
    const handleVisibilityChange = () => {
      if (document.hidden) {
        audio.pause();
      } else {
        if (isPlaying) {
          audio.play().catch(() => { });
        }
      }
    };

    let playAttemptInProgress = false;

    const handleInitialInteraction = () => {
      if (isPlaying || !audio || playAttemptInProgress) return;

      playAttemptInProgress = true;

      audio.play().then(() => {
        setIsPlaying(true);
        playAttemptInProgress = false;
        // Only remove the listeners once playback actually succeeds
        document.removeEventListener('pointerdown', handleInitialInteraction, { capture: true });
        document.removeEventListener('keydown', handleInitialInteraction, { capture: true });
      }).catch((err) => {
        playAttemptInProgress = false;
        // If browser still rejects (e.g. strict autoplay policy), ignore silently
        if (err.name !== 'NotAllowedError') {
          console.error("Background Audio Error:", err);
        }
      });
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('pointerdown', handleInitialInteraction, { capture: true });
    document.addEventListener('keydown', handleInitialInteraction, { capture: true });

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('pointerdown', handleInitialInteraction, { capture: true });
      document.removeEventListener('keydown', handleInitialInteraction, { capture: true });
    };
  }, [isPlaying]);

  const toggleSound = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch(err => console.error("Audio playback failed:", err));
    }
  };

  return (
    <>
      {/* <audio
        ref={audioRef}
        src="/sound/Lights(chosic.com).mp3"
        loop
        preload="auto"
      /> */}
      <button
        onClick={toggleSound}
        className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white/80 hover:text-white hover:bg-black/80 transition-all duration-300 shadow-lg hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]"
        aria-label={isPlaying ? "Mute background music" : "Unmute background music"}
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5" />
        ) : (
          <VolumeX className="w-5 h-5" />
        )}
      </button>
    </>
  );
}
