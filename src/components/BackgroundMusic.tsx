import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

// The MP3 in /public/jeene-laga-hoon.mp3 is trimmed cleanly to start at 0:38
// with a soft 0.6s fade-in, so native HTML5 looping works reliably on every mobile browser
// without seeking race conditions or InvalidStateError on iOS/Android WebViews.
const SONG_SRC = '/jeene-laga-hoon.mp3';
const DEFAULT_VOLUME = 0.72;

export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const userPausedRef = useRef(false);
  const playPendingRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.muted = false;
    try {
      audio.volume = DEFAULT_VOLUME;
    } catch {
      // iOS Safari treats HTMLAudioElement.volume as read-only
    }

    let listenersActive = true;

    const removeUnlockListeners = () => {
      if (!listenersActive) return;
      listenersActive = false;
      window.removeEventListener('touchstart', handleFirstGesture, true);
      window.removeEventListener('touchend', handleFirstGesture, true);
      window.removeEventListener('click', handleFirstGesture, true);
      window.removeEventListener('keydown', handleFirstGesture, true);
    };

    // Call audio.play() SYNCHRONOUSLY inside trusted user gestures (required by iOS Safari,
    // Instagram/WhatsApp WebViews, and strict Android Chrome policies)
    const tryPlaySync = () => {
      if (userPausedRef.current || !audio.paused || playPendingRef.current) return;

      playPendingRef.current = true;
      audio.muted = false;
      try {
        audio.volume = DEFAULT_VOLUME;
      } catch {
        // Ignore read-only volume on iOS
      }

      try {
        const result = audio.play();
        if (result && typeof result.then === 'function') {
          result
            .then(() => {
              playPendingRef.current = false;
              setIsPlaying(true);
              removeUnlockListeners();
            })
            .catch(() => {
              playPendingRef.current = false;
              setIsPlaying(false);
            });
        } else {
          playPendingRef.current = false;
          setIsPlaying(!audio.paused);
          if (!audio.paused) removeUnlockListeners();
        }
      } catch {
        playPendingRef.current = false;
        setIsPlaying(false);
      }
    };

    function handleFirstGesture(e: Event) {
      // Let the dedicated play/pause button handle its own toggle cleanly
      if (
        toggleBtnRef.current &&
        e.target instanceof Node &&
        toggleBtnRef.current.contains(e.target)
      ) {
        return;
      }
      if (userPausedRef.current) {
        removeUnlockListeners();
        return;
      }
      tryPlaySync();
    }

    const handlePlaying = () => {
      playPendingRef.current = false;
      setIsPlaying(true);
      removeUnlockListeners();
    };

    const handlePause = () => {
      playPendingRef.current = false;
      setIsPlaying(false);
    };

    // Fallback loop guard in case a mobile WebView ignores the native loop attribute
    const handleEnded = () => {
      if (userPausedRef.current) return;
      try {
        audio.currentTime = 0;
      } catch {
        // Ignore seek errors
      }
      tryPlaySync();
    };

    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    // Register gesture unlock listeners immediately (before attempting autoplay)
    // so even an instant tap on mobile unlocks audio on the very first touch
    window.addEventListener('touchstart', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('touchend', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('click', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, { capture: true, passive: true });

    // Also try immediate autoplay for desktop / browsers that permit it
    tryPlaySync();

    return () => {
      removeUnlockListeners();
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
      return;
    }

    userPausedRef.current = false;
    audio.muted = false;
    try {
      audio.volume = DEFAULT_VOLUME;
    } catch {
      // Ignore read-only volume on iOS
    }

    // Call play() synchronously inside the button click handler for 100% mobile reliability
    const result = audio.play();
    if (result && typeof result.then === 'function') {
      result
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // If the element hadn't loaded yet on a slow mobile connection, load & play again
          audio.load();
          audio
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        });
    } else {
      setIsPlaying(!audio.paused);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={SONG_SRC}
        loop
        preload="auto"
        playsInline
        aria-hidden="true"
      />

      {/* Soft, unobtrusive pastel music toggle pinned to top-right */}
      <button
        ref={toggleBtnRef}
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Pause background song' : 'Play background song'}
        title={isPlaying ? 'Pause music' : 'Tap to play music'}
        className="pastel-secondary-btn fixed top-3.5 right-3.5 z-[60] flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#B06784] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28BB0] sm:top-5 sm:right-5"
      >
        {isPlaying ? (
          <Volume2 className="h-[18px] w-[18px]" />
        ) : (
          <VolumeX className="h-[18px] w-[18px]" />
        )}
      </button>
    </>
  );
}
