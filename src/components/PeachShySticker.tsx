import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import peachShyGif from '../assets/peach-shy.gif';
import shyCatGif from '../assets/shy-cat.gif';
import catKissGif from '../assets/cat-kiss.gif';
import { BunnyIllustration } from './BunnyIllustration';

interface PeachShyStickerProps {
  mode: 'cover' | 'sorry' | 'kiss' | 'blush';
  isExcited?: boolean;
}

export function PeachShySticker({ mode, isExcited = false }: PeachShyStickerProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const gifSrc =
    mode === 'sorry'
      ? shyCatGif
      : mode === 'kiss' || mode === 'blush'
        ? catKissGif
        : peachShyGif;
  const altText =
    mode === 'sorry'
      ? 'Cute shy cat sticker animation for a gentle apology'
      : mode === 'kiss' || mode === 'blush'
        ? 'Cute cat kiss sticker animation'
        : 'Cute blushing shy peach cat sticker animation';

  if (imgFailed) {
    return (
      <BunnyIllustration
        variant={mode === 'cover' ? 'peaceful' : mode === 'sorry' ? 'sorry' : 'final'}
        isBlushing={mode === 'blush'}
        isWavingExcited={isExcited}
      />
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center py-2">
      {/* Soft pulsing pastel pink glow behind the sticker */}
      <div
        aria-hidden="true"
        className="animate-bunny-glow pointer-events-none absolute h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(255,178,210,0.52)_52%,transparent_76%)] blur-xl"
      />

      {/* Tiny floating pastel hearts flanking the sticker */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="#FF98BC"
        className="animate-heart-gentle pointer-events-none absolute top-4 left-6 h-5 w-5 opacity-90 sm:left-10"
      >
        <path d="M12 20.6C12 20.6 3.8 15 3.8 9C3.8 6.1 6.1 4 8.7 4C10.3 4 11.4 4.9 12 6.1C12.6 4.9 13.7 4 15.3 4C17.9 4 20.2 6.1 20.2 9C20.2 15 12 20.6 12 20.6Z" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="#D6BFFA"
        style={{ animationDelay: '0.9s' }}
        className="animate-heart-gentle pointer-events-none absolute top-3.5 right-7 h-4 w-4 opacity-90 sm:right-11"
      >
        <path d="M12 20.6C12 20.6 3.8 15 3.8 9C3.8 6.1 6.1 4 8.7 4C10.3 4 11.4 4.9 12 6.1C12.6 4.9 13.7 4 15.3 4C17.9 4 20.2 6.1 20.2 9C20.2 15 12 20.6 12 20.6Z" />
      </svg>

      {/* Delicate twinkling sparkles */}
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="#FFE09C"
        className="animate-soft-sparkle pointer-events-none absolute top-14 right-5 h-4 w-4 sm:right-8"
      >
        <path d="M10 1L11.8 8.2L19 10L11.8 11.8L10 19L8.2 11.8L1 10L8.2 8.2L10 1Z" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="#FFF6D6"
        style={{ animationDelay: '1.3s' }}
        className="animate-soft-sparkle pointer-events-none absolute bottom-14 left-5 h-3.5 w-3.5 sm:left-9"
      >
        <path d="M10 1L11.8 8.2L19 10L11.8 11.8L10 19L8.2 11.8L1 10L8.2 8.2L10 1Z" />
      </svg>

      {/* Two tiny gently swaying pastel daisies on left & right bottom */}
      <svg
        aria-hidden="true"
        viewBox="0 0 36 44"
        fill="none"
        className="animate-flower-sway pointer-events-none absolute bottom-2.5 left-5 h-9 w-8 sm:left-9"
      >
        <path d="M18 40 Q16 30 18 20" stroke="#A7D4AF" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="13" cy="31" rx="4.5" ry="2.2" transform="rotate(-24 13 31)" fill="#B8DFBE" />
        <circle cx="18" cy="11" r="4.2" fill="#FFFDFB" stroke="#F0CCD8" strokeWidth="0.9" />
        <circle cx="23.6" cy="15" r="4.2" fill="#FFFDFB" stroke="#F0CCD8" strokeWidth="0.9" />
        <circle cx="21.5" cy="21.4" r="4.2" fill="#FFFDFB" stroke="#F0CCD8" strokeWidth="0.9" />
        <circle cx="14.5" cy="21.4" r="4.2" fill="#FFFDFB" stroke="#F0CCD8" strokeWidth="0.9" />
        <circle cx="12.4" cy="15" r="4.2" fill="#FFFDFB" stroke="#F0CCD8" strokeWidth="0.9" />
        <circle cx="18" cy="16.6" r="3.4" fill="#FFE09C" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 36 44"
        fill="none"
        style={{ animationDelay: '1.15s' }}
        className="animate-flower-sway pointer-events-none absolute right-5 bottom-2.5 h-9 w-8 sm:right-9"
      >
        <path d="M18 40 Q20 30 18 20" stroke="#A7D4AF" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="23" cy="31" rx="4.5" ry="2.2" transform="rotate(24 23 31)" fill="#B8DFBE" />
        <circle cx="18" cy="11" r="4.2" fill="#FFFDFB" stroke="#DFCCF5" strokeWidth="0.9" />
        <circle cx="23.6" cy="15" r="4.2" fill="#FFFDFB" stroke="#DFCCF5" strokeWidth="0.9" />
        <circle cx="21.5" cy="21.4" r="4.2" fill="#FFFDFB" stroke="#DFCCF5" strokeWidth="0.9" />
        <circle cx="14.5" cy="21.4" r="4.2" fill="#FFFDFB" stroke="#DFCCF5" strokeWidth="0.9" />
        <circle cx="12.4" cy="15" r="4.2" fill="#FFFDFB" stroke="#DFCCF5" strokeWidth="0.9" />
        <circle cx="18" cy="16.6" r="3.4" fill="#FFE09C" />
      </svg>

      {/* Extra rising hearts when opening cover or blushing */}
      <AnimatePresence>
        {(isExcited || mode === 'blush') && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
            {[
              { x: '22%', delay: 0, size: 15, color: '#FF92B8' },
              { x: '48%', delay: 0.22, size: 16, color: '#F684AE' },
              { x: '74%', delay: 0.12, size: 14, color: '#D7BFFB' },
              { x: '34%', delay: 0.4, size: 13, color: '#FFB4D0' },
            ].map((h, i) => (
              <motion.svg
                key={i}
                viewBox="0 0 24 24"
                fill={h.color}
                initial={{ opacity: 0, y: 20, scale: 0.55 }}
                animate={{ opacity: [0, 0.95, 0], y: -38, scale: 1.05 }}
                transition={{
                  duration: mode === 'blush' ? 2.6 : 0.85,
                  delay: h.delay,
                  repeat: mode === 'blush' ? Infinity : 0,
                  repeatDelay: 0.5,
                  ease: 'easeOut',
                }}
                style={{
                  position: 'absolute',
                  left: h.x,
                  top: '26%',
                  width: h.size,
                  height: h.size,
                }}
              >
                <path d="M12 20.6C12 20.6 3.8 15 3.8 9C3.8 6.1 6.1 4 8.7 4C10.3 4 11.4 4.9 12 6.1C12.6 4.9 13.7 4 15.3 4C17.9 4 20.2 6.1 20.2 9C20.2 15 12 20.6 12 20.6Z" />
              </motion.svg>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Animated cute cat GIF sticker */}
      <motion.img
        src={gifSrc}
        alt={altText}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        animate={
          isExcited
            ? { scale: 1.08, y: -4, rotate: [0, -3, 3, 0] }
            : mode === 'blush'
              ? { scale: [0.92, 1.04, 1] }
              : { scale: 1 }
        }
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`relative z-10 w-auto rounded-2xl object-contain drop-shadow-[0_10px_20px_rgba(214,136,166,0.22)] ${
          mode === 'sorry'
            ? 'h-[168px] max-w-[184px] sm:h-[184px] sm:max-w-[200px]'
            : 'h-[186px] max-w-[200px] sm:h-[208px] sm:max-w-[224px]'
        }`}
      />
    </div>
  );
}
