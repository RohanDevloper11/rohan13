import { type RefObject, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PeachShySticker } from '../components/PeachShySticker';
import { LetterCard } from '../components/LetterCard';
import { PageTransition } from '../components/PageTransition';
import { PastelButton } from '../components/PastelButton';
import type { PastelParticlesHandle } from '../components/PastelParticlesCanvas';

interface Page4ForBubuuProps {
  onNext: () => void;
  particlesRef: RefObject<PastelParticlesHandle | null>;
}

const FINAL_LETTER_LINES = [
  "I know I don't always express everything perfectly",
  'But I hope you know that you are genuinely important to me',
  'I love making you smile and I love all our little moments together',
  'I want us to keep understanding each other laughing together and making beautiful memories',
  'Thank you for being you Vanshika',
  'You mean a lot to your Bittu 🥹💕',
];

export function Page4ForBubuu({ onNext, particlesRef }: Page4ForBubuuProps) {
  const [hasBlushed, setHasBlushed] = useState(false);

  // Gentle romantic shower of cute hearts & flowers when she arrives on the page
  useEffect(() => {
    const timer = window.setTimeout(() => {
      particlesRef.current?.emitFinalShower(false);
    }, 280);
    return () => window.clearTimeout(timer);
  }, [particlesRef]);

  const handleMakeMeBlush = () => {
    setHasBlushed(true);
    // Soft romantic shower of tiny pink hearts, flowers and sparkles
    particlesRef.current?.emitFinalShower(true);
  };

  return (
    <PageTransition pageKey="page-4">
      <LetterCard className="text-center">
        {/* Soft pink rounded illustration panel featuring the cute Cat Kiss GIF */}
        <motion.div
          animate={
            hasBlushed
              ? {
                  boxShadow:
                    'inset 0 4px 18px rgba(235, 132, 170, 0.3), 0 0 32px rgba(255, 180, 210, 0.5)',
                }
              : {}
          }
          transition={{ duration: 0.5 }}
          className="pastel-pink-panel relative flex min-h-[222px] w-full items-center justify-center overflow-hidden rounded-[26px] px-4 py-3 sm:min-h-[242px]"
        >
          <PeachShySticker mode={hasBlushed ? 'blush' : 'kiss'} />
        </motion.div>

        {/* Dancing Script handwritten heading */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="font-handwritten mt-6 text-[40px] leading-[1.12] font-bold text-[#5A3946] sm:text-[48px]"
          style={{ textWrap: 'balance' }}
        >
          One last thing, Bubuu ♡
        </motion.h1>

        {/* Heartfelt final message */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="pastel-letter-inner mt-4 rounded-[24px] px-5 py-6 text-left sm:px-7 sm:py-6"
        >
          <div className="font-rounded space-y-3.5 text-[15.5px] leading-[1.72] font-medium text-[#644551] sm:text-[16px]">
            {FINAL_LETTER_LINES.map((line, index) => (
              <p
                key={index}
                className={
                  index >= FINAL_LETTER_LINES.length - 2
                    ? 'font-semibold text-[#7A4B5E]'
                    : ''
                }
              >
                {line}
              </p>
            ))}
          </div>
        </motion.div>

        {/* Interactive "Make me blush ♡" button & revealed sweet ending leading to the kiss video */}
        <div className="mt-7 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!hasBlushed ? (
              <motion.div
                key="blush-btn"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
              >
                <PastelButton
                  onClick={handleMakeMeBlush}
                  onBurst={(x, y) => particlesRef.current?.emitButtonBurst(x, y)}
                  className="min-w-[215px]"
                >
                  Make me blush ♡
                </PastelButton>
              </motion.div>
            ) : (
              <motion.div
                key="blush-reveal"
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <div className="rounded-[24px] border border-[#F8C6DA] bg-gradient-to-b from-[#FFF2F7] to-[#FFE7F0] px-5 py-5 shadow-[inset_0_2px_8px_rgba(255,255,255,0.85)]">
                  <p className="font-handwritten text-[30px] leading-[1.28] font-bold text-[#B8577B] sm:text-[34px]">
                    You&apos;re my favorite notification and my favorite little person to annoy ♡
                  </p>
                  <p className="font-ui mt-3 text-[14px] font-bold tracking-wide text-[#9A6D7E]">
                    Made with love by your Bittu
                  </p>
                </div>

                <div className="mt-6 flex justify-center">
                  <PastelButton
                    onClick={onNext}
                    onBurst={(x, y) => particlesRef.current?.emitButtonBurst(x, y)}
                    className="min-w-[225px]"
                  >
                    One little kiss for you ♡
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
