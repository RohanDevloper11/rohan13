import {
  type MouseEvent as ReactMouseEvent,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, RotateCcw } from 'lucide-react';
import { LetterCard } from '../components/LetterCard';
import { PageTransition } from '../components/PageTransition';
import { PastelButton } from '../components/PastelButton';
import type { PastelParticlesHandle } from '../components/PastelParticlesCanvas';

interface Page5KissForBubuuProps {
  onReplay: () => void;
  particlesRef: RefObject<PastelParticlesHandle | null>;
}

const KISS_VIDEO_SRC = '/kiss-for-bubuu.mp4';

export function Page5KissForBubuu({ onReplay, particlesRef }: Page5KissForBubuuProps) {
  const [sentKissBack, setSentKissBack] = useState(false);
  const [videoTappedCount, setVideoTappedCount] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoPanelRef = useRef<HTMLDivElement | null>(null);

  // Trigger a romantic shower of pastel hearts & flowers upon arrival and ensure video loops smoothly
  useEffect(() => {
    const showerTimer = window.setTimeout(() => {
      particlesRef.current?.emitFinalShower(true);
    }, 320);

    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.loop = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Will resume seamlessly on first tap if browser power-saver paused autoplay
        });
      }
    }

    return () => {
      window.clearTimeout(showerTimer);
    };
  }, [particlesRef]);

  const handleVideoTap = (e: ReactMouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (video && video.paused) {
      video.play().catch(() => {});
    }
    setVideoTappedCount((c) => c + 1);
    particlesRef.current?.emitButtonBurst(e.clientX, e.clientY);
  };

  const handleSendKissBack = () => {
    setSentKissBack(true);
    particlesRef.current?.emitFinalShower(true);

    const rect = videoPanelRef.current?.getBoundingClientRect();
    if (rect) {
      particlesRef.current?.emitEnvelopeHearts(
        rect.left + rect.width / 2,
        rect.top + rect.height * 0.45
      );
    }
  };

  return (
    <PageTransition pageKey="page-5">
      <LetterCard className="text-center">
        {/* Handwritten romantic heading */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-handwritten text-[40px] leading-[1.12] font-bold text-[#5A3946] sm:text-[48px]"
          style={{ textWrap: 'balance' }}
        >
          A little kiss for you, Bubuu ♡
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="font-rounded mx-auto mt-2 max-w-[340px] text-[15px] leading-relaxed font-medium text-[#8B6474] sm:text-[15.5px]"
        >
          Recorded this little kiss just for my cutiepie 💕
        </motion.p>

        {/* Soft glowing pastel blush panel framing the looping 9:16 kiss video */}
        <motion.div
          ref={videoPanelRef}
          onClick={handleVideoTap}
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="pastel-pink-panel relative mt-5 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-[28px] px-4 py-5 sm:px-6 sm:py-6"
          style={{
            boxShadow: sentKissBack
              ? 'inset 0 4px 18px rgba(235, 132, 170, 0.32), 0 0 36px rgba(255, 178, 210, 0.55)'
              : undefined,
          }}
        >
          {/* Soft pink-lavender dreamy halo behind the video frame (pure radial gradient for smooth mobile playback) */}
          <div
            aria-hidden="true"
            className="animate-bunny-glow pointer-events-none absolute h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,164,202,0.48)_0%,rgba(255,212,232,0.24)_48%,transparent_72%)]"
          />

          {/* Tiny floating pastel hearts & sparkles around the edges of the video */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="#FF8FB7"
            className="animate-heart-gentle pointer-events-none absolute top-5 left-5 h-4 w-4 opacity-90 sm:left-8"
          >
            <path d="M12 20.6C12 20.6 3.8 15 3.8 9C3.8 6.1 6.1 4 8.7 4C10.3 4 11.4 4.9 12 6.1C12.6 4.9 13.7 4 15.3 4C17.9 4 20.2 6.1 20.2 9C20.2 15 12 20.6 12 20.6Z" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="#D8C0FA"
            style={{ animationDelay: '0.9s' }}
            className="animate-heart-gentle pointer-events-none absolute top-9 right-5 h-4 w-4 opacity-90 sm:right-8"
          >
            <path d="M12 20.6C12 20.6 3.8 15 3.8 9C3.8 6.1 6.1 4 8.7 4C10.3 4 11.4 4.9 12 6.1C12.6 4.9 13.7 4 15.3 4C17.9 4 20.2 6.1 20.2 9C20.2 15 12 20.6 12 20.6Z" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="#FFA7C7"
            style={{ animationDelay: '1.5s' }}
            className="animate-heart-gentle pointer-events-none absolute bottom-8 left-6 h-3.5 w-3.5 opacity-85 sm:left-10"
          >
            <path d="M12 20.6C12 20.6 3.8 15 3.8 9C3.8 6.1 6.1 4 8.7 4C10.3 4 11.4 4.9 12 6.1C12.6 4.9 13.7 4 15.3 4C17.9 4 20.2 6.1 20.2 9C20.2 15 12 20.6 12 20.6Z" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="#FFE09C"
            className="animate-soft-sparkle pointer-events-none absolute right-6 bottom-10 h-4 w-4 sm:right-9"
          >
            <path d="M10 1L11.8 8.2L19 10L11.8 11.8L10 19L8.2 11.8L1 10L8.2 8.2L10 1Z" />
          </svg>
          <span
            aria-hidden="true"
            className="animate-soft-sparkle pointer-events-none absolute top-1/2 left-4 h-2.5 w-2.5 rounded-full bg-white/90 shadow-[0_0_10px_rgba(255,255,255,0.95)] sm:left-7"
          />
          <span
            aria-hidden="true"
            style={{ animationDelay: '1.1s' }}
            className="animate-soft-sparkle pointer-events-none absolute top-1/3 right-4 h-2 w-2 rounded-full bg-[#FFE4A6]/95 shadow-[0_0_8px_rgba(255,224,156,0.9)] sm:right-7"
          />

          {/* Rounded pastel polaroid-style portrait frame preserving exact 9:16 ratio without cropping */}
          <motion.div
            key={videoTappedCount}
            animate={videoTappedCount > 0 ? { scale: [1, 1.022, 1] } : {}}
            transition={{ duration: 0.32, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-[244px] rounded-[24px] border-[4px] border-white/95 bg-[#FFEBF3] p-1 shadow-[0_18px_38px_-12px_rgba(218,122,162,0.45),0_4px_14px_rgba(255,190,216,0.4)] sm:max-w-[268px]"
          >
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[20px] bg-[#FAD7E6]">
              <video
                ref={videoRef}
                src={KISS_VIDEO_SRC}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label="A sweet looping kiss video recorded for Bubuu"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Interactive sweet kiss-back button & final keepsake sign-off */}
        <div className="mt-6 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!sentKissBack ? (
              <motion.div
                key="kiss-back-btn"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col items-center gap-3.5"
              >
                <PastelButton
                  onClick={handleSendKissBack}
                  onBurst={(x, y) => particlesRef.current?.emitButtonBurst(x, y)}
                  className="min-w-[225px]"
                >
                  <Heart className="h-4 w-4 fill-white/90" />
                  <span>Send a kiss back ♡</span>
                </PastelButton>

                <PastelButton
                  variant="secondary"
                  onClick={onReplay}
                  onBurst={(x, y) => particlesRef.current?.emitButtonBurst(x, y)}
                  ariaLabel="Replay from the beginning"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Replay ♡</span>
                </PastelButton>
              </motion.div>
            ) : (
              <motion.div
                key="kiss-back-reveal"
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <div className="rounded-[24px] border border-[#F8C6DA] bg-gradient-to-b from-[#FFF2F7] to-[#FFE7F0] px-5 py-4 shadow-[inset_0_2px_8px_rgba(255,255,255,0.85)]">
                  <p className="font-handwritten text-[30px] leading-[1.24] font-bold text-[#B8577B] sm:text-[34px]">
                    Caught it!! Hehe I love you so much, Bubuu 💗
                  </p>
                  <p className="font-ui mt-2 text-[13.5px] font-bold tracking-wide text-[#9A6D7E]">
                    Always yours, Bittu ♡
                  </p>
                </div>

                <div className="mt-5 flex justify-center">
                  <PastelButton
                    variant="secondary"
                    onClick={onReplay}
                    onBurst={(x, y) => particlesRef.current?.emitButtonBurst(x, y)}
                    ariaLabel="Replay from the beginning"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Replay ♡</span>
                  </PastelButton>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </LetterCard>
    </PageTransition>
  );
}
