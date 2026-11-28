import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const START_OFFSET_SECONDS = 38;
const TARGET_VOLUME = 0.55;

export function RomanticMusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userMutedRef = useRef(false);
  const startedRef = useRef(false);
  const fadeIntervalRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const fadeInAudio = useCallback((audio: HTMLAudioElement) => {
    if (fadeIntervalRef.current) {
      window.clearInterval(fadeIntervalRef.current);
    }
    audio.volume = 0.05;
    fadeIntervalRef.current = window.setInterval(() => {
      if (audio.paused || audio.muted) {
        if (fadeIntervalRef.current) window.clearInterval(fadeIntervalRef.current);
        return;
      }
      const nextVol = Math.min(TARGET_VOLUME, audio.volume + 0.05);
      audio.volume = nextVol;
      if (nextVol >= TARGET_VOLUME && fadeIntervalRef.current) {
        window.clearInterval(fadeIntervalRef.current);
      }
    }, 90);
  }, []);

  const ensureStartOffset = useCallback((audio: HTMLAudioElement) => {
    if (
      Number.isFinite(audio.duration) &&
      audio.duration > START_OFFSET_SECONDS + 1 &&
      audio.currentTime < START_OFFSET_SECONDS - 0.5
    ) {
      try {
        audio.currentTime = START_OFFSET_SECONDS;
      } catch {
        // Seek will apply on loadedmetadata / canplay
      }
    }
  }, []);

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userMutedRef.current) return;

    ensureStartOffset(audio);
    try {
      await audio.play();
      ensureStartOffset(audio);
      if (!startedRef.current) {
        startedRef.current = true;
        fadeInAudio(audio);
      } else {
        audio.volume = TARGET_VOLUME;
      }
      setIsPlaying(true);
      setIsMuted(false);
    } catch {
      // Autoplay blocked until first user gesture; global listener will start immediately on tap
    }
  }, [ensureStartOffset, fadeInAudio]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.preload = 'auto';
    audio.volume = TARGET_VOLUME;

    const handleLoadedMetadata = () => {
      ensureStartOffset(audio);
    };

    const handleCanPlay = () => {
      if (!startedRef.current) {
        ensureStartOffset(audio);
      }
    };

    // Seamless custom loop back to 0:38 when song finishes
    const handleEnded = () => {
      try {
        audio.currentTime = START_OFFSET_SECONDS;
      } catch {
        // Ignore seek error
      }
      if (!userMutedRef.current) {
        void audio.play().catch(() => {});
      }
    };

    const handleTimeUpdate = () => {
      if (
        Number.isFinite(audio.duration) &&
        audio.duration > START_OFFSET_SECONDS + 2 &&
        audio.currentTime >= audio.duration - 0.25
      ) {
        audio.currentTime = START_OFFSET_SECONDS;
      }
    };

    const handlePlay = () => {
      ensureStartOffset(audio);
      setIsPlaying(true);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    // Try immediate autoplay (works when browser permits)
    void startPlayback();

    // Unlock audio smoothly on the very first touch/click anywhere (Chrome, Safari, Instagram WebView)
    const handleFirstInteraction = () => {
      if (userMutedRef.current) return;
      if (audio.paused) {
        void startPlayback();
      }
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { capture: true, passive: true });
    window.addEventListener('touchstart', handleFirstInteraction, { capture: true, passive: true });
    window.addEventListener('click', handleFirstInteraction, { capture: true, passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { capture: true, passive: true });

    return () => {
      if (fadeIntervalRef.current) window.clearInterval(fadeIntervalRef.current);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      window.removeEventListener('pointerdown', handleFirstInteraction, { capture: true });
      window.removeEventListener('touchstart', handleFirstInteraction, { capture: true });
      window.removeEventListener('click', handleFirstInteraction, { capture: true });
      window.removeEventListener('keydown', handleFirstInteraction, { capture: true });
    };
  }, [ensureStartOffset, startPlayback]);

  const handleToggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying && !isMuted) {
      userMutedRef.current = true;
      audio.pause();
      setIsMuted(true);
      setIsPlaying(false);
    } else {
      userMutedRef.current = false;
      setIsMuted(false);
      void startPlayback();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/jeene-laga-hoon.mp3"
        playsInline
        aria-hidden="true"
      />

      {/* Quiet pastel floating music toggle in top-right corner */}
      <button
        type="button"
        onClick={handleToggleAudio}
        aria-label={isPlaying && !isMuted ? 'Pause background music' : 'Play background music'}
        title={isPlaying && !isMuted ? 'Pause song' : 'Play Jeene Laga Hoon'}
        className="pastel-secondary-btn fixed top-3.5 right-3.5 z-[60] flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#B86184] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28BB0] sm:top-5 sm:right-5"
      >
        {isPlaying && !isMuted ? (
          <Volume2 className="h-[19px] w-[19px]" />
        ) : (
          <VolumeX className="h-[19px] w-[19px] opacity-75" />
        )}
      </button>
    </>
  );
}
