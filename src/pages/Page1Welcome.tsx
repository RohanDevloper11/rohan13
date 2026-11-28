import { type MouseEvent as ReactMouseEvent, type RefObject, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import cutePleaseGif from '../assets/cute-please.gif';
import peachShyGif from '../assets/peach-shy.gif';
import { BunnyIllustration } from '../components/BunnyIllustration';
import { LetterCard } from '../components/LetterCard';
import { PageTransition } from '../components/PageTransition';
import { PastelButton } from '../components/PastelButton';
import type { PastelParticlesHandle } from '../components/PastelParticlesCanvas';

interface Page1WelcomeProps {
  onContinue: () => void;
  particlesRef: RefObject<PastelParticlesHandle | null>;
}

export function Page1Welcome({ onContinue, particlesRef }: Page1WelcomeProps) {
  const [showPopup, setShowPopup] = useState(true);
  const [isOpening, setIsOpening] = useState(false);
  const [popupGifFailed, setPopupGifFailed] = useState(false);

  const gifPanelRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  // Emit gentle floating hearts & glowing sparkles right after popup closes and reveals the GIF card
  useEffect(() => {
    if (showPopup) return;
    const t = window.setTimeout(() => {
      const rect = gifPanelRef.current?.getBoundingClientRect();
      if (rect) {
        particlesRef.current?.emitEnvelopeHearts(
          rect.left + rect.width / 2,
          rect.top + rect.height * 0.55
        );
      }
    }, 260);
    return () => window.clearTimeout(t);
  }, [showPopup, particlesRef]);

  const handleClosePopup = (e: ReactMouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    particlesRef.current?.emitButtonBurst(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2
    );
    setShowPopup(false);
  };

  const handleContinueToApology = (e: ReactMouseEvent<HTMLButtonElement>) => {
    if (isOpening) return;
    setIsOpening(true);

    const rect = e.currentTarget.getBoundingClientRect();
    particlesRef.current?.emitButtonBurst(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2
    );

    timerRef.current = window.setTimeout(() => {
      onContinue();
    }, 440);
  };

  return (
    <PageTransition pageKey="page-1">
      {/* First-time Welcome Pop-Up Modal with Cute Adorable Please GIF */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            key="welcome-popup-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-popup-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#FFF1F6]/62 px-4 py-6 backdrop-blur-md"
          >
            <motion.div
              key="welcome-popup-card"
              initial={{ opacity: 0, scale: 0.86, y: 22 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -16 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="pastel-main-card relative mx-auto w-full max-w-[440px] rounded-[34px] p-5 text-center sm:max-w-[490px] sm:p-7"
            >
              {/* Soft pink rounded panel featuring the uploaded Cute Adorable Please GIF */}
              <div className="pastel-pink-panel relative flex min-h-[214px] w-full items-center justify-center overflow-hidden rounded-[26px] px-4 py-3 sm:min-h-[236px]">
                {/* Soft pink glow pulsing behind the GIF */}
                <div
                  aria-hidden="true"
                  className="animate-bunny-glow pointer-events-none absolute h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(255,176,208,0.52)_52%,transparent_76%)] blur-xl"
                />

                {/* Tiny floating hearts & sparkles around the popup GIF */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="#FF94B9"
                  className="animate-heart-gentle pointer-events-none absolute top-4 left-6 h-4 w-4 opacity-90 sm:left-9"
                >
                  <path d="M12 20.6C12 20.6 3.8 15 3.8 9C3.8 6.1 6.1 4 8.7 4C10.3 4 11.4 4.9 12 6.1C12.6 4.9 13.7 4 15.3 4C17.9 4 20.2 6.1 20.2 9C20.2 15 12 20.6 12 20.6Z" />
                </svg>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="#D6BFFA"
                  style={{ animationDelay: '0.95s' }}
                  className="animate-heart-gentle pointer-events-none absolute top-5 right-7 h-4 w-4 opacity-90 sm:right-10"
                >
                  <path d="M12 20.6C12 20.6 3.8 15 3.8 9C3.8 6.1 6.1 4 8.7 4C10.3 4 11.4 4.9 12 6.1C12.6 4.9 13.7 4 15.3 4C17.9 4 20.2 6.1 20.2 9C20.2 15 12 20.6 12 20.6Z" />
                </svg>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="#FFE09C"
                  className="animate-soft-sparkle pointer-events-none absolute right-6 bottom-6 h-4 w-4"
                >
                  <path d="M10 1L11.8 8.2L19 10L11.8 11.8L10 19L8.2 11.8L1 10L8.2 8.2L10 1Z" />
                </svg>
                <span
                  aria-hidden="true"
                  className="animate-soft-sparkle pointer-events-none absolute bottom-10 left-8 h-2.5 w-2.5 rounded-full bg-white/90 blur-[1px]"
                />

                {popupGifFailed ? (
                  <BunnyIllustration variant="peaceful" />
                ) : (
                  <motion.img
                    src={cutePleaseGif}
                    alt="Cute adorable please sticker animation"
                    referrerPolicy="no-referrer"
                    onError={() => setPopupGifFailed(true)}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="relative z-10 h-auto max-h-[195px] w-auto max-w-full rounded-[20px] object-contain drop-shadow-[0_10px_20px_rgba(216,136,166,0.22)] sm:max-h-[216px]"
                  />
                )}
              </div>

              {/* Staggered opening popup copy */}
              <div className="px-2 pt-6 pb-2 sm:px-4 sm:pt-7">
                <motion.h1
                  id="welcome-popup-title"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="font-handwritten text-[44px] leading-[1.12] font-bold tracking-wide text-[#5A3946] sm:text-[52px]"
                  style={{ textWrap: 'balance' }}
                >
                  Hello Bubuu 💗
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="font-rounded mx-auto mt-3.5 max-w-[340px] text-[16.5px] leading-relaxed font-semibold text-[#755362] sm:text-[17.5px]"
                >
                  Meri angry bird gussa hai mere se? 🥺
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
                  className="font-rounded mx-auto mt-2.5 max-w-[350px] text-[15.5px] leading-relaxed font-medium text-[#8B6676] sm:text-[16.5px]"
                >
                  Alee yaall toh mene aapke liye kuch banaya hai
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.86, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-7 flex justify-center"
                >
                  <PastelButton
                    onClick={handleClosePopup}
                    className="min-w-[235px]"
                  >
                    See what I made for you ♡
                  </PastelButton>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Opening Reveal Card (revealed cleanly as soon as she taps the welcome popup button) */}
      <motion.div
        animate={
          isOpening
            ? { scale: 1.035, opacity: 0, y: -10 }
            : showPopup
              ? { scale: 0.96, opacity: 0.45 }
              : { scale: 1, opacity: 1, y: 0 }
        }
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={showPopup ? 'pointer-events-none select-none blur-[4px]' : ''}
      >
        <LetterCard className="text-center">
          {/* Softly blurred pastel pink backdrop & glowing frame for the surprise GIF */}
          <div
            ref={gifPanelRef}
            className="pastel-pink-panel relative flex min-h-[250px] w-full items-center justify-center overflow-hidden rounded-[26px] p-4 sm:min-h-[280px] sm:p-5"
          >
            {/* Softly blurred dreamy pink-lavender background wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,222,236,0.75)_0%,rgba(244,218,248,0.45)_55%,rgba(255,235,244,0.3)_100%)] backdrop-blur-md"
            />

            {/* Soft pink glow pulsing behind the GIF */}
            <div
              aria-hidden="true"
              className="animate-bunny-glow pointer-events-none absolute h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(255,156,196,0.58)_0%,rgba(255,200,224,0.34)_52%,transparent_75%)] blur-2xl"
            />

            {/* Delicate glowing particles, tiny floating hearts & sparkles around the GIF */}
            <span
              aria-hidden="true"
              className="animate-soft-sparkle pointer-events-none absolute top-5 left-7 h-2.5 w-2.5 rounded-full bg-white/90 shadow-[0_0_10px_rgba(255,255,255,0.95)]"
            />
            <span
              aria-hidden="true"
              style={{ animationDelay: '0.8s' }}
              className="animate-soft-sparkle pointer-events-none absolute right-9 bottom-7 h-2.5 w-2.5 rounded-full bg-[#FFE4A6]/95 shadow-[0_0_10px_rgba(255,224,156,0.9)]"
            />
            <span
              aria-hidden="true"
              style={{ animationDelay: '1.4s' }}
              className="animate-soft-sparkle pointer-events-none absolute bottom-12 left-6 h-2 w-2 rounded-full bg-[#FFB4D2]/95 shadow-[0_0_8px_rgba(255,168,204,0.9)]"
            />

            {/* Tiny floating pastel hearts */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="#FF92B8"
              className="animate-heart-gentle pointer-events-none absolute top-4 right-6 h-4 w-4 opacity-90"
            >
              <path d="M12 20.6C12 20.6 3.8 15 3.8 9C3.8 6.1 6.1 4 8.7 4C10.3 4 11.4 4.9 12 6.1C12.6 4.9 13.7 4 15.3 4C17.9 4 20.2 6.1 20.2 9C20.2 15 12 20.6 12 20.6Z" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="#D8C0FA"
              style={{ animationDelay: '1.0s' }}
              className="animate-heart-gentle pointer-events-none absolute bottom-4 left-7 h-4 w-4 opacity-90"
            >
              <path d="M12 20.6C12 20.6 3.8 15 3.8 9C3.8 6.1 6.1 4 8.7 4C10.3 4 11.4 4.9 12 6.1C12.6 4.9 13.7 4 15.3 4C17.9 4 20.2 6.1 20.2 9C20.2 15 12 20.6 12 20.6Z" />
            </svg>

            {/* Twinkling mini sparkles */}
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="#FFE09C"
              className="animate-soft-sparkle pointer-events-none absolute top-11 left-4 h-4 w-4"
            >
              <path d="M10 1L11.8 8.2L19 10L11.8 11.8L10 19L8.2 11.8L1 10L8.2 8.2L10 1Z" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="#FFF6D6"
              style={{ animationDelay: '1.15s' }}
              className="animate-soft-sparkle pointer-events-none absolute top-14 right-4 h-3.5 w-3.5"
            >
              <path d="M10 1L11.8 8.2L19 10L11.8 11.8L10 19L8.2 11.8L1 10L8.2 8.2L10 1Z" />
            </svg>

            {/* Peach Shy GIF display: fully visible without cropping or stretching */}
            <motion.div
              initial={false}
              animate={showPopup ? { opacity: 0.7, scale: 0.92 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex w-full items-center justify-center"
            >
              <img
                src={peachShyGif}
                alt="Personal surprise GIF made for Bubuu"
                referrerPolicy="no-referrer"
                className="block h-auto max-h-[300px] w-auto max-w-full rounded-[20px] object-contain shadow-[0_14px_30px_-8px_rgba(220,126,164,0.35)]"
              />
            </motion.div>
          </div>

          {/* Caption & Continue button revealed smoothly after the popup closes */}
          <div className="px-2 pt-6 pb-3 sm:px-5 sm:pt-7">
            <motion.p
              initial={false}
              animate={showPopup ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: showPopup ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="font-handwritten text-[36px] leading-[1.18] font-bold text-[#5A3946] sm:text-[42px]"
              style={{ textWrap: 'balance' }}
            >
              Made this just for you, Bubuu ♡
            </motion.p>

            <motion.div
              initial={false}
              animate={showPopup ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: showPopup ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex justify-center"
            >
              <PastelButton
                onClick={handleContinueToApology}
                disabled={isOpening || showPopup}
                className="min-w-[225px]"
              >
                Continue, my cutiepie
              </PastelButton>
            </motion.div>
          </div>
        </LetterCard>
      </motion.div>
    </PageTransition>
  );
}
