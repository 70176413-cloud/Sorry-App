import { useCallback, useEffect, useRef } from 'react';
import { BACKGROUND_MUSIC_CONFIG } from '../config/music';

export function useBackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startedRef = useRef(false);

  const attemptPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (startedRef.current && !audio.paused) return;

    audio.volume = BACKGROUND_MUSIC_CONFIG.targetVolume;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          startedRef.current = true;
        })
        .catch(() => {
          // Browser blocked autoplay before first gesture; first interaction listener will trigger it.
        });
    }
  }, []);

  useEffect(() => {
    const audio = new Audio(BACKGROUND_MUSIC_CONFIG.defaultSrc);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = BACKGROUND_MUSIC_CONFIG.targetVolume;
    audioRef.current = audio;

    // Attempt immediate autoplay if browser permits
    attemptPlay();

    const unlockAudio = () => {
      attemptPlay();
    };

    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      audio.pause();
      audio.src = '';
    };
  }, [attemptPlay]);

  const startMusic = useCallback(() => {
    attemptPlay();
  }, [attemptPlay]);

  const highlightSong = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      attemptPlay();
    } else {
      audio.volume = Math.min(0.85, BACKGROUND_MUSIC_CONFIG.targetVolume + 0.12);
    }
  }, [attemptPlay]);

  return {
    startMusic,
    highlightSong,
  };
}
