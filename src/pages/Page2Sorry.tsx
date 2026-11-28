import { type MouseEvent as ReactMouseEvent, type RefObject, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { PeekingBunny } from '../components/BunnyIllustration';
import { PeachShySticker } from '../components/PeachShySticker';
import { LetterCard } from '../components/LetterCard';
import { PageTransition } from '../components/PageTransition';
import { PastelButton } from '../components/PastelButton';
import type { PastelParticlesHandle } from '../components/PastelParticlesCanvas';

interface Page2SorryProps {
  onNext: () => void;
  particlesRef: RefObject<PastelParticlesHandle | null>;
}

interface ApologyParagraph {
  text: string;
  emphasis?: 'opening' | 'love' | 'closing';
}

const APOLOGY_PARAGRAPHS: ApologyParagraph[] = [
  { text: "Bubuu I'm sorry 🥺💗", emphasis: 'opening' },
  { text: "I'm sorry maine aapko wo video abhi tak nahi bheji" },
  { text: "I'm sorry agar maine aapko hurt kiya ho" },
  { text: "I'm sorry preboards ki datesheet bhejna bhul gaya" },
  { text: "Aur I'm sorry agar aaj meri kisi baat se aapko bura laga ho" },
  {
    text: 'Kabhi kabhi na aapke saamne mera chhota sa bachpana bahar aa jata hai aur main apni baatein sahi se express nahi kar pata',
  },
  { text: 'But one thing I really want you to know' },
  { text: 'I love you so so much meri Bubuu 💗', emphasis: 'love' },
  { text: 'Aap mere liye bahut special ho aur aapki smile mere liye sabse pyaari hai' },
  { text: 'Aaj aapko thoda sa extra pyaar aur laad pyaar dena chahta hu' },
  {
    text: 'So please meri cutiepie thoda sa smile kar do na 🥺💕',
    emphasis: 'closing',
  },
];

export function Page2Sorry({ onNext, particlesRef }: Page2SorryProps) {
  const [bunnyBlushing, setBunnyBlushing] = useState(false);
  const [bunnyWaving, setBunnyWaving] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  const stickerPanelRef = useRef<HTMLDivElement | null>(null);
  const letterCardRef = useRef<HTMLDivElement | null>(null);
  const leaveTimerRef = useRef<number | null>(null);

  // Float a few little hearts when page opens, and trigger bunny blush + upward pink hearts
  // right when the "I love you so so much meri Bubuu 💗" paragraph fades in (index 7)
  useEffect(() => {
    const openTimer = window.setTimeout(() => {
      const rect = stickerPanelRef.current?.getBoundingClientRect();
      if (rect) {
        particlesRef.current?.emitEnvelopeHearts(
          rect.left + rect.width / 2,
          rect.top + rect.height * 0.65
        );
      }
    }, 320);

    // Paragraph 7 delay = 0.22 + 7 * 0.14 = 1.2s -> blush & float hearts right as it appears
    const blushTimer = window.setTimeout(() => {
      setBunnyBlushing(true);
      const cardRect = letterCardRef.current?.getBoundingClientRect();
      if (cardRect) {
        particlesRef.current?.emitEnvelopeHearts(
          cardRect.left + cardRect.width * 0.72,
          cardRect.top + 8
        );
      }
    }, 1250);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(blushTimer);
      if (leaveTimerRef.current) window.clearTimeout(leaveTimerRef.current);
    };
  }, [particlesRef]);

  const handleStickerTap = () => {
    const rect = stickerPanelRef.current?.getBoundingClientRect();
    if (rect) {
      particlesRef.current?.emitEnvelopeHearts(
        rect.left + rect.width / 2,
        rect.top + rect.height * 0.65
      );
    }
  };

  const handleOkayClick = (e: ReactMouseEvent<HTMLButtonElement>) => {
    if (isLeaving) return;
    setIsLeaving(true);
    setBunnyWaving(true);

    const rect = e.currentTarget.getBoundingClientRect();
    particlesRef.current?.emitButtonBurst(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2
    );

    // Let the button bounce & peeking bunny wave warmly before moving to Page 3
    leaveTimerRef.current = window.setTimeout(() => {
      onNext();
    }, 580);
  };

  return (
    <PageTransition pageKey="page-2">
      <LetterCard className="relative text-center">
        {/* Delicate flower & sparkle accents hugging the outer corners of the card */}
        <svg
          aria-hidden="true"
          viewBox="0 0 28 28"
          fill="none"
          className="animate-flower-sway pointer-events-none absolute -top-2.5 -left-2 h-6 w-6 opacity-85"
        >
          <circle cx="14" cy="7" r="3.6" fill="#FFFDFB" stroke="#F2C8D8" strokeWidth="1" />
          <circle cx="20.4" cy="11.6" r="3.6" fill="#FFFDFB" stroke="#F2C8D8" strokeWidth="1" />
          <circle cx="18" cy="19" r="3.6" fill="#FFFDFB" stroke="#F2C8D8" strokeWidth="1" />
          <circle cx="10" cy="19" r="3.6" fill="#FFFDFB" stroke="#F2C8D8" strokeWidth="1" />
          <circle cx="7.6" cy="11.6" r="3.6" fill="#FFFDFB" stroke="#F2C8D8" strokeWidth="1" />
          <circle cx="14" cy="13.8" r="3" fill="#FFE09C" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="#FFE09C"
          className="animate-soft-sparkle pointer-events-none absolute -top-2 right-5 h-4 w-4"
        >
          <path d="M10 1L11.8 8.2L19 10L11.8 11.8L10 19L8.2 11.8L1 10L8.2 8.2L10 1Z" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 28 28"
          fill="none"
          style={{ animationDelay: '1.2s' }}
          className="animate-flower-sway pointer-events-none absolute -right-2 bottom-6 h-6 w-6 opacity-85"
        >
          <circle cx="14" cy="7" r="3.6" fill="#FFFDFB" stroke="#DFCBF5" strokeWidth="1" />
          <circle cx="20.4" cy="11.6" r="3.6" fill="#FFFDFB" stroke="#DFCBF5" strokeWidth="1" />
          <circle cx="18" cy="19" r="3.6" fill="#FFFDFB" stroke="#DFCBF5" strokeWidth="1" />
          <circle cx="10" cy="19" r="3.6" fill="#FFFDFB" stroke="#DFCBF5" strokeWidth="1" />
          <circle cx="7.6" cy="11.6" r="3.6" fill="#FFFDFB" stroke="#DFCBF5" strokeWidth="1" />
          <circle cx="14" cy="13.8" r="3" fill="#FFE09C" />
        </svg>

        {/* Cute Shy Cat GIF sticker in soft pink illustration panel */}
        <motion.div
          ref={stickerPanelRef}
          onClick={handleStickerTap}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="pastel-pink-panel mx-auto flex min-h-[192px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-[26px] px-4 py-2.5 sm:min-h-[208px]"
          title="Tap for a few extra floating hearts"
        >
          <PeachShySticker mode="sorry" />
        </motion.div>

        {/* Dancing Script heading & gentle subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="mt-5"
        >
          <h1
            className="font-handwritten text-[42px] leading-[1.12] font-bold text-[#5A3946] sm:text-[48px]"
            style={{ textWrap: 'balance' }}
          >
            Sorry Bubuu 🥺
          </h1>
          <p className="font-rounded mt-1.5 text-[15px] font-medium text-[#986F80] sm:text-[16px]">
            Bas aaj kuch chhoti chhoti baatein kehni thi...
          </p>
        </motion.div>

        {/* Gently floating pastel letter card with a tiny blinking/blushing bunny peeking from behind */}
        <div ref={letterCardRef} className="relative mt-11">
          {/* Tiny bunny peeking over top-right edge of letter card */}
          <div className="absolute -top-[52px] right-4 z-10 sm:right-6">
            <PeekingBunny isBlushing={bunnyBlushing} isWaving={bunnyWaving} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: [0, -3, 0] }}
            transition={{
              opacity: { duration: 0.55, delay: 0.2 },
              y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
            }}
            className="pastel-letter-inner relative z-20 rounded-[26px] px-5 py-6 text-left sm:px-7 sm:py-7"
          >
            <div className="font-rounded space-y-4 text-[15.5px] leading-[1.72] font-medium text-[#644551] sm:text-[16px]">
              {APOLOGY_PARAGRAPHS.map((para, index) => {
                const isOpening = para.emphasis === 'opening';
                const isLove = para.emphasis === 'love';
                const isClosing = para.emphasis === 'closing';

                const paragraphClass = isOpening
                  ? 'font-handwritten text-[29px] leading-snug font-bold text-[#C85C84] sm:text-[31px]'
                  : isLove
                    ? 'font-handwritten pt-1 text-[30px] leading-snug font-bold text-[#CC5784] drop-shadow-[0_2px_10px_rgba(244,148,184,0.22)] sm:text-[32px]'
                    : isClosing
                      ? 'font-handwritten pt-1 text-[28px] leading-snug font-bold text-[#C85C84] sm:text-[30px]'
                      : '';

                return (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 7 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.48,
                      delay: 0.22 + index * 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={paragraphClass}
                  >
                    {para.text}
                  </motion.p>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Cute pink gradient button with gentle bounce, heart burst & bunny wave */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={
            isLeaving
              ? { opacity: 1, scale: [1, 0.93, 1.07, 1] }
              : { opacity: 1, y: 0 }
          }
          transition={{ duration: isLeaving ? 0.45 : 0.45, delay: isLeaving ? 0 : 0.38 }}
          className="mt-7 flex justify-center pb-1"
        >
          <PastelButton
            onClick={handleOkayClick}
            disabled={isLeaving}
            className="min-w-[205px]"
          >
            Okay Bittu ♡
          </PastelButton>
        </motion.div>
      </LetterCard>
    </PageTransition>
  );
}
