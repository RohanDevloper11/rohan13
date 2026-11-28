import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const START_SECONDS = 38;
const TARGET_VOLUME = 0.62;

export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const fadeInVolume = useCallback((audio: HTMLAudioElement) => {
    if (fadeFrameRef.current) {
      window.cancelAnimationFrame(fadeFrameRef.current);
    }
    audio.volume = 0.04;
    const startTime = performance.now();
    const durationMs = 1100;

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      audio.volume = 0.04 + (TARGET_VOLUME - 0.04) * progress;
      if (progress < 1 && !audio.paused) {
        fadeFrameRef.current = window.requestAnimationFrame(step);
      }
    };
    fadeFrameRef.current = window.requestAnimationFrame(step);
  }, []);

  const startFromOffset = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userPausedRef.current) return false;

    try {
      if (audio.readyState >= 1 && audio.currentTime < START_SECONDS - 0.5) {
        audio.currentTime = START_SECONDS;
      }
      await audio.play();
      if (audio.currentTime < START_SECONDS - 0.5) {
        audio.currentTime = START_SECONDS;
      }
      fadeInVolume(audio);
      setIsPlaying(true);
      return true;
    } catch {
      setIsPlaying(false);
      return false;
    }
  }, [fadeInVolume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      if (audio.currentTime < START_SECONDS - 0.5) {
        audio.currentTime = START_SECONDS;
      }
    };

    // Loop seamlessly back to 0:38 instead of 0:00
    const handleEnded = () => {
      audio.currentTime = START_SECONDS;
      if (!userPausedRef.current) {
        void audio.play().catch(() => setIsPlaying(false));
      }
    };

    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);

    let removeGestureListeners: (() => void) | null = null;

    // Try gentle autoplay immediately; if blocked by mobile browser policy,
    // unlock smoothly on the very first user tap or click anywhere on the page
    void startFromOffset().then((started) => {
      if (started) return;

      const unlockOnGesture = () => {
        if (userPausedRef.current) {
          removeGestureListeners?.();
          return;
        }
        void startFromOffset().then((ok) => {
          if (ok) removeGestureListeners?.();
        });
      };

      removeGestureListeners = () => {
        window.removeEventListener('pointerdown', unlockOnGesture, true);
        window.removeEventListener('touchstart', unlockOnGesture, true);
        window.removeEventListener('click', unlockOnGesture, true);
        removeGestureListeners = null;
      };

      window.addEventListener('pointerdown', unlockOnGesture, true);
      window.addEventListener('touchstart', unlockOnGesture, true);
      window.addEventListener('click', unlockOnGesture, true);
    });

    return () => {
      removeGestureListeners?.();
      if (fadeFrameRef.current) window.cancelAnimationFrame(fadeFrameRef.current);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
    };
  }, [startFromOffset]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      void startFromOffset();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/jeene-laga-hoon.mp3"
        preload="auto"
        playsInline
      />

      {/* Soft, unobtrusive pastel music toggle pinned to top-right */}
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Pause background song' : 'Play background song'}
        title={isPlaying ? 'Pause music' : 'Play music'}
        className="pastel-secondary-btn fixed top-3.5 right-3.5 z-[60] flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#B06784] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28BB0] sm:top-5 sm:right-5"
      >
        {isPlaying ? <Volume2 className="h-[18px] w-[18px]" /> : <VolumeX className="h-[18px] w-[18px]" />}
      </button>
    </>
  );
}
