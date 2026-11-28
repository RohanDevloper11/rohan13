import { motion, AnimatePresence } from 'motion/react';

export type BunnyVariant = 'peaceful' | 'sorry' | 'final';

interface BunnyIllustrationProps {
  variant: BunnyVariant;
  isBlushing?: boolean;
  isWavingExcited?: boolean;
  className?: string;
}

/**
 * Original cute kawaii pastel bunny SVG artwork with soft white fur,
 * baby-pink inner ears, gently moving ears, rosy blush cheeks,
 * continuous GIF-like blinking & waving, handwritten-note pose,
 * soft pulsing pink glow behind the bunny, and blushing paw-cover animation.
 */
export function BunnyIllustration({
  variant,
  isBlushing = false,
  isWavingExcited = false,
  className = '',
}: BunnyIllustrationProps) {
  const showCoverDecor = variant === 'peaceful';
  const showBlushDecor = variant === 'final' && isBlushing;

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Soft pink glow pulsing gently behind the bunny */}
      <div
        aria-hidden="true"
        className="animate-bunny-glow pointer-events-none absolute h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.82)_0%,rgba(255,182,212,0.52)_52%,transparent_76%)] blur-xl"
      />

      {/* Extra floating hearts upward when she opens the invitation cover */}
      <AnimatePresence>
        {isWavingExcited && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
            {[
              { x: '24%', delay: 0, size: 15, color: '#FF98BC' },
              { x: '48%', delay: 0.08, size: 17, color: '#F688B0' },
              { x: '70%', delay: 0.14, size: 14, color: '#D7BFFB' },
              { x: '36%', delay: 0.2, size: 13, color: '#FFB4D0' },
              { x: '60%', delay: 0.05, size: 14, color: '#FFA4C4' },
            ].map((h, i) => (
              <motion.svg
                key={i}
                viewBox="0 0 24 24"
                fill={h.color}
                initial={{ opacity: 0, y: 24, scale: 0.5 }}
                animate={{ opacity: [0, 1, 0], y: -52, scale: 1.05 }}
                transition={{ duration: 0.85, delay: h.delay, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  left: h.x,
                  top: '35%',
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

      {/* Soft floating hearts & gentle sparkles when bunny blushes on Page 4 */}
      <AnimatePresence>
        {showBlushDecor && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
            {[
              { x: '18%', y: '24%', delay: 0, size: 16, color: '#F78EB4' },
              { x: '78%', y: '22%', delay: 0.25, size: 15, color: '#FF9EC1' },
              { x: '26%', y: '12%', delay: 0.45, size: 12, color: '#D6B8FA' },
              { x: '72%', y: '10%', delay: 0.15, size: 13, color: '#F59BB9' },
              { x: '50%', y: '6%', delay: 0.35, size: 14, color: '#FF8EB6' },
            ].map((heart, idx) => (
              <motion.svg
                key={idx}
                viewBox="0 0 24 24"
                fill={heart.color}
                initial={{ opacity: 0, y: 18, scale: 0.5 }}
                animate={{
                  opacity: [0, 0.95, 0.85, 0],
                  y: [16, -12, -26],
                  scale: [0.6, 1.05, 0.92],
                }}
                transition={{
                  duration: 2.8,
                  delay: heart.delay,
                  repeat: Infinity,
                  repeatDelay: 0.6,
                  ease: 'easeOut',
                }}
                style={{
                  position: 'absolute',
                  left: heart.x,
                  top: heart.y,
                  width: heart.size,
                  height: heart.size,
                }}
              >
                <path d="M12 20.6C12 20.6 3.8 15 3.8 9C3.8 6.1 6.1 4 8.7 4C10.3 4 11.4 4.9 12 6.1C12.6 4.9 13.7 4 15.3 4C17.9 4 20.2 6.1 20.2 9C20.2 15 12 20.6 12 20.6Z" />
              </motion.svg>
            ))}

            {[
              { x: '14%', y: '44%', delay: 0.1 },
              { x: '84%', y: '42%', delay: 0.4 },
              { x: '82%', y: '68%', delay: 0.7 },
              { x: '17%', y: '68%', delay: 0.55 },
            ].map((sp, i) => (
              <motion.svg
                key={`sp-${i}`}
                viewBox="0 0 20 20"
                fill="#FFE196"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: [0, 1, 0.35, 1, 0], scale: [0.5, 1.1, 0.8, 1.05, 0.5] }}
                transition={{
                  duration: 2.4,
                  delay: sp.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  position: 'absolute',
                  left: sp.x,
                  top: sp.y,
                  width: 14,
                  height: 14,
                }}
              >
                <path d="M10 1L11.8 8.2L19 10L11.8 11.8L10 19L8.2 11.8L1 10L8.2 8.2L10 1Z" />
              </motion.svg>
            ))}
          </div>
        )}
      </AnimatePresence>

      <svg
        viewBox="0 0 240 200"
        className="relative h-auto w-full max-w-[235px] overflow-visible drop-shadow-[0_10px_18px_rgba(216,144,172,0.16)]"
        fill="none"
        role="img"
        aria-label={
          variant === 'sorry'
            ? 'Cute white pastel bunny holding a little handwritten note and tiny flower'
            : isBlushing
              ? 'Cute white pastel bunny blushing shyly and covering its face with little paws'
              : 'Cute white pastel bunny sitting peacefully with rosy pink cheeks and gentle wave'
        }
      >
        <defs>
          <radialGradient id="bunnyFurGrad" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="72%" stopColor="#FFFBF8" />
            <stop offset="100%" stopColor="#F9EEF2" />
          </radialGradient>
          <linearGradient id="earPinkGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD6E4" />
            <stop offset="100%" stopColor="#FFB8D0" />
          </linearGradient>
          <radialGradient id="cheekBlushGrad" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor={isBlushing ? '#FF82AE' : '#FFAEC9'}
              stopOpacity={isBlushing ? '0.94' : '0.74'}
            />
            <stop offset="100%" stopColor="#FFAEC9" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft pastel ground shadow oval under bunny */}
        <ellipse cx="120" cy="176" rx="56" ry="11" fill="#E8B8CA" opacity="0.34" />

        {/* Cover page continuous GIF-like floating hearts, swaying flowers & occasional sparkles */}
        {showCoverDecor && (
          <g>
            {/* Left tiny floating heart */}
            <g className="animate-heart-gentle">
              <path
                d="M44 74C44 74 32 66.2 32 58.6C32 54.8 35 52 38.4 52C40.5 52 42.1 53.1 44 54.8C45.9 53.1 47.5 52 49.6 52C53 52 56 54.8 56 58.6C56 66.2 44 74 44 74Z"
                fill="#FF9FC1"
              />
            </g>
            {/* Right tiny floating heart */}
            <g className="animate-heart-gentle" style={{ animationDelay: '0.95s' }}>
              <path
                d="M196 66C196 66 186 59.5 186 53.2C186 50.1 188.5 47.8 191.3 47.8C193.1 47.8 194.5 48.7 196 50.2C197.5 48.7 198.9 47.8 200.7 47.8C203.5 47.8 206 50.1 206 53.2C206 59.5 196 66 196 66Z"
                fill="#F7A7C7"
              />
            </g>
            {/* Tiny lavender accent heart higher left */}
            <g className="animate-heart-gentle" style={{ animationDelay: '1.65s' }}>
              <path
                d="M66 39C66 39 59.5 34.8 59.5 30.8C59.5 28.8 61.1 27.3 62.9 27.3C64.1 27.3 65 27.9 66 28.9C67 27.9 67.9 27.3 69.1 27.3C70.9 27.3 72.5 28.8 72.5 30.8C72.5 34.8 66 39 66 39Z"
                fill="#D6BFFA"
                opacity="0.9"
              />
            </g>

            {/* Small occasional twinkling sparkles */}
            <g className="animate-soft-sparkle" transform="translate(174, 34)">
              <path d="M0 -7 L1.4 -1.4 L7 0 L1.4 1.4 L0 7 L-1.4 1.4 L-7 0 L-1.4 -1.4 Z" fill="#FFE09C" />
            </g>
            <g className="animate-soft-sparkle" style={{ animationDelay: '1.35s' }} transform="translate(36, 108)">
              <path d="M0 -5.5 L1.1 -1.1 L5.5 0 L1.1 1.1 L0 5.5 L-1.1 1.1 L-5.5 0 L-1.1 -1.1 Z" fill="#FFF7D8" />
            </g>
            <g className="animate-soft-sparkle" style={{ animationDelay: '2.1s' }} transform="translate(204, 106)">
              <path d="M0 -5.5 L1.1 -1.1 L5.5 0 L1.1 1.1 L0 5.5 L-1.1 1.1 L-5.5 0 L-1.1 -1.1 Z" fill="#FFE09C" />
            </g>

            {/* Left tiny swaying flower */}
            <g className="animate-flower-sway" transform="translate(46, 152)">
              <path d="M0 16 Q-2 8 0 0" stroke="#A7D4AF" strokeWidth="2.4" strokeLinecap="round" />
              <ellipse cx="-5" cy="9" rx="4.5" ry="2.2" transform="rotate(-24 -5 9)" fill="#B8DFBE" />
              <circle cx="0" cy="-6" r="4.2" fill="#FFFDFB" stroke="#F0CCD8" strokeWidth="0.9" />
              <circle cx="5.6" cy="-2" r="4.2" fill="#FFFDFB" stroke="#F0CCD8" strokeWidth="0.9" />
              <circle cx="3.5" cy="4.4" r="4.2" fill="#FFFDFB" stroke="#F0CCD8" strokeWidth="0.9" />
              <circle cx="-3.5" cy="4.4" r="4.2" fill="#FFFDFB" stroke="#F0CCD8" strokeWidth="0.9" />
              <circle cx="-5.6" cy="-2" r="4.2" fill="#FFFDFB" stroke="#F0CCD8" strokeWidth="0.9" />
              <circle cx="0" cy="-0.4" r="3.4" fill="#FFE09C" />
            </g>

            {/* Right tiny swaying flower */}
            <g className="animate-flower-sway" style={{ animationDelay: '1.2s' }} transform="translate(194, 152)">
              <path d="M0 16 Q2 8 0 0" stroke="#A7D4AF" strokeWidth="2.4" strokeLinecap="round" />
              <ellipse cx="5" cy="9" rx="4.5" ry="2.2" transform="rotate(24 5 9)" fill="#B8DFBE" />
              <circle cx="0" cy="-6" r="4.2" fill="#FFFDFB" stroke="#DFCCF5" strokeWidth="0.9" />
              <circle cx="5.6" cy="-2" r="4.2" fill="#FFFDFB" stroke="#DFCCF5" strokeWidth="0.9" />
              <circle cx="3.5" cy="4.4" r="4.2" fill="#FFFDFB" stroke="#DFCCF5" strokeWidth="0.9" />
              <circle cx="-3.5" cy="4.4" r="4.2" fill="#FFFDFB" stroke="#DFCCF5" strokeWidth="0.9" />
              <circle cx="-5.6" cy="-2" r="4.2" fill="#FFFDFB" stroke="#DFCCF5" strokeWidth="0.9" />
              <circle cx="0" cy="-0.4" r="3.4" fill="#FFE09C" />
            </g>
          </g>
        )}

        {/* Final page gentle hearts & flowers before blushing */}
        {variant === 'final' && !isBlushing && (
          <g>
            <g className="animate-heart-gentle">
              <path
                d="M48 72C48 72 38 65.5 38 59.2C38 56.1 40.5 53.8 43.3 53.8C45.1 53.8 46.5 54.7 48 56.2C49.5 54.7 50.9 53.8 52.7 53.8C55.5 53.8 58 56.1 58 59.2C58 65.5 48 72 48 72Z"
                fill="#FFA5C5"
                opacity="0.88"
              />
            </g>
            <g className="animate-soft-sparkle" transform="translate(184, 52)">
              <path d="M0 -6 L1.2 -1.2 L6 0 L1.2 1.2 L0 6 L-1.2 1.2 L-6 0 L-1.2 -1.2 Z" fill="#FFE09C" />
            </g>
            <g className="animate-flower-sway" transform="translate(192, 152)">
              <path d="M0 15 Q2 8 0 0" stroke="#A7D4AF" strokeWidth="2.3" strokeLinecap="round" />
              <circle cx="0" cy="-5.5" r="3.8" fill="#FFFDFB" stroke="#F0CCD8" strokeWidth="0.9" />
              <circle cx="5.2" cy="-1.6" r="3.8" fill="#FFFDFB" stroke="#F0CCD8" strokeWidth="0.9" />
              <circle cx="3.2" cy="4.2" r="3.8" fill="#FFFDFB" stroke="#F0CCD8" strokeWidth="0.9" />
              <circle cx="-3.2" cy="4.2" r="3.8" fill="#FFFDFB" stroke="#F0CCD8" strokeWidth="0.9" />
              <circle cx="-5.2" cy="-1.6" r="3.8" fill="#FFFDFB" stroke="#F0CCD8" strokeWidth="0.9" />
              <circle cx="0" cy="0" r="3.1" fill="#FFE09C" />
            </g>
          </g>
        )}

        {/* Main Bunny Body Group with gentle cozy breathing */}
        <g className="animate-bunny-breathe">
          {/* Fluffy round tail peeking on right */}
          <circle
            cx="158"
            cy="152"
            r="13"
            fill="#FFFDFB"
            stroke="#D6B5C1"
            strokeWidth="2.2"
          />

          {/* Left ear with gentle continuous movement */}
          <g className={variant === 'sorry' ? '' : 'animate-ear-left'} transform={variant === 'sorry' ? 'rotate(-13 98 62)' : undefined}>
            <ellipse
              cx="96"
              cy="46"
              rx="14"
              ry="34"
              fill="url(#bunnyFurGrad)"
              stroke="#D6B5C1"
              strokeWidth="2.4"
            />
            <ellipse cx="96" cy="48" rx="7.2" ry="23" fill="url(#earPinkGrad)" />
          </g>

          {/* Right ear with gentle continuous movement */}
          <g className={variant === 'sorry' ? '' : 'animate-ear-right'} transform={variant === 'sorry' ? 'rotate(13 142 62)' : undefined}>
            <ellipse
              cx="144"
              cy="46"
              rx="14"
              ry="34"
              fill="url(#bunnyFurGrad)"
              stroke="#D6B5C1"
              strokeWidth="2.4"
            />
            <ellipse cx="144" cy="48" rx="7.2" ry="23" fill="url(#earPinkGrad)" />
          </g>

          {/* Chubby soft sitting body */}
          <path
            d="M84 146 C84 118, 98 106, 120 106 C142 106, 156 118, 156 146 C156 167, 143 175, 120 175 C97 175, 84 167, 84 146 Z"
            fill="url(#bunnyFurGrad)"
            stroke="#D6B5C1"
            strokeWidth="2.4"
          />

          {/* Soft belly tint */}
          <ellipse cx="120" cy="147" rx="20" ry="18" fill="#FFF2F6" opacity="0.7" />

          {/* Little sitting feet */}
          <ellipse
            cx="98"
            cy="171"
            rx="14"
            ry="8.5"
            fill="#FFFDFB"
            stroke="#D6B5C1"
            strokeWidth="2.2"
          />
          <ellipse cx="98" cy="172" rx="6.5" ry="3.8" fill="#FFDCE8" />
          <ellipse
            cx="142"
            cy="171"
            rx="14"
            ry="8.5"
            fill="#FFFDFB"
            stroke="#D6B5C1"
            strokeWidth="2.2"
          />
          <ellipse cx="142" cy="172" rx="6.5" ry="3.8" fill="#FFDCE8" />

          {/* Adorable round bunny head */}
          <ellipse
            cx="120"
            cy="96"
            rx="44"
            ry="38"
            fill="url(#bunnyFurGrad)"
            stroke="#D6B5C1"
            strokeWidth="2.4"
          />

          {/* Rosy pink cheeks (intensify smoothly when blushing) */}
          <motion.ellipse
            cx="93"
            cy="106"
            rx={isBlushing ? 13 : 9.5}
            ry={isBlushing ? 7.5 : 5.6}
            fill="url(#cheekBlushGrad)"
            animate={{
              scale: isBlushing ? [1, 1.12, 1.06] : 1,
              opacity: isBlushing ? 1 : 0.84,
            }}
            transition={{ duration: 0.55 }}
          />
          <motion.ellipse
            cx="147"
            cy="106"
            rx={isBlushing ? 13 : 9.5}
            ry={isBlushing ? 7.5 : 5.6}
            fill="url(#cheekBlushGrad)"
            animate={{
              scale: isBlushing ? [1, 1.12, 1.06] : 1,
              opacity: isBlushing ? 1 : 0.84,
            }}
            transition={{ duration: 0.55 }}
          />

          {/* Cute tiny eyes — curved shy happy arcs when blushing, gentle blinking eyes otherwise */}
          {isBlushing ? (
            <g stroke="#5B3D48" strokeWidth="2.6" strokeLinecap="round" fill="none">
              <path d="M97 96 Q103 89 109 96" />
              <path d="M131 96 Q137 89 143 96" />
            </g>
          ) : (
            <g className="animate-bunny-blink">
              <circle cx="103" cy="95" r="4.1" fill="#543843" />
              <circle cx="101.6" cy="93.4" r="1.4" fill="#FFFFFF" />
              <circle cx="137" cy="95" r="4.1" fill="#543843" />
              <circle cx="135.6" cy="93.4" r="1.4" fill="#FFFFFF" />
            </g>
          )}

          {/* Tiny soft pink nose + sweet w-mouth */}
          <ellipse cx="120" cy="101.5" rx="3.4" ry="2.3" fill="#F49CB8" />
          {variant === 'sorry' ? (
            <path
              d="M115.5 107.5 Q120 105.5 124.5 107.5"
              stroke="#6A4A57"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
          ) : (
            <path
              d="M114.2 106.2 Q117.2 109.6 120 106.6 Q122.8 109.6 125.8 106.2"
              stroke="#6A4A57"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          )}

          {/* Variant-specific paws & held items */}
          {variant === 'peaceful' && (
            <>
              <ellipse
                cx="97"
                cy="141"
                rx="9.5"
                ry="12"
                transform="rotate(24 97 141)"
                fill="#FFFDFB"
                stroke="#D6B5C1"
                strokeWidth="2.2"
              />
              <g className={isWavingExcited ? 'animate-bunny-wave-excited' : 'animate-bunny-wave'}>
                <ellipse
                  cx="154"
                  cy="128"
                  rx="9.5"
                  ry="13"
                  transform="rotate(-34 154 128)"
                  fill="#FFFDFB"
                  stroke="#D6B5C1"
                  strokeWidth="2.2"
                />
                <circle cx="155" cy="124" r="3" fill="#FFDCE8" />
              </g>
            </>
          )}

          {variant === 'sorry' && (
            <>
              <g className="animate-flower-sway" transform="translate(154, 134)">
                <path d="M0 15 Q-2 6 0 -2" stroke="#9ACFA4" strokeWidth="2.3" strokeLinecap="round" />
                <circle cx="0" cy="-7" r="4" fill="#FFFDFB" stroke="#F1C7D7" strokeWidth="0.9" />
                <circle cx="5.2" cy="-3" r="4" fill="#FFFDFB" stroke="#F1C7D7" strokeWidth="0.9" />
                <circle cx="3.2" cy="3" r="4" fill="#FFFDFB" stroke="#F1C7D7" strokeWidth="0.9" />
                <circle cx="-3.2" cy="3" r="4" fill="#FFFDFB" stroke="#F1C7D7" strokeWidth="0.9" />
                <circle cx="-5.2" cy="-3" r="4" fill="#FFFDFB" stroke="#F1C7D7" strokeWidth="0.9" />
                <circle cx="0" cy="-1.5" r="3" fill="#FFE09C" />
              </g>

              {/* Little folded handwritten apology envelope held in front */}
              <g transform="translate(97, 128) rotate(-3)">
                <rect
                  x="0"
                  y="0"
                  width="46"
                  height="32"
                  rx="7"
                  fill="#FFFDF9"
                  stroke="#E5B7C8"
                  strokeWidth="2"
                />
                <path
                  d="M4 5 L23 18 L42 5"
                  stroke="#EDC4D4"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <path
                  d="M23 22.5C23 22.5 18 19.3 18 16.3C18 14.8 19.2 13.7 20.6 13.7C21.5 13.7 22.4 14.2 23 15C23.6 14.2 24.5 13.7 25.4 13.7C26.8 13.7 28 14.8 28 16.3C28 19.3 23 22.5 23 22.5Z"
                  fill="#F68EB3"
                />
              </g>

              <ellipse
                cx="97"
                cy="144"
                rx="8.5"
                ry="10.5"
                transform="rotate(26 97 144)"
                fill="#FFFDFB"
                stroke="#D6B5C1"
                strokeWidth="2.1"
              />
              <ellipse
                cx="143"
                cy="144"
                rx="8.5"
                ry="10.5"
                transform="rotate(-26 143 144)"
                fill="#FFFDFB"
                stroke="#D6B5C1"
                strokeWidth="2.1"
              />
            </>
          )}

          {variant === 'final' && (
            <>
              <motion.g
                initial={false}
                animate={
                  isBlushing
                    ? { x: 8, y: -33, rotate: 28 }
                    : { x: 0, y: 0, rotate: 0 }
                }
                transition={{ type: 'spring', stiffness: 170, damping: 16 }}
                style={{ originX: '98px', originY: '140px' }}
              >
                <ellipse
                  cx="98"
                  cy="140"
                  rx="10.5"
                  ry="13"
                  transform="rotate(20 98 140)"
                  fill="#FFFDFB"
                  stroke="#D6B5C1"
                  strokeWidth="2.2"
                />
                <circle cx="98" cy="138" r="3.4" fill="#FFD9E7" opacity="0.85" />
              </motion.g>

              <motion.g
                initial={false}
                animate={
                  isBlushing
                    ? { x: -8, y: -33, rotate: -28 }
                    : { x: 0, y: 0, rotate: 0 }
                }
                transition={{ type: 'spring', stiffness: 170, damping: 16 }}
                style={{ originX: '142px', originY: '140px' }}
              >
                <ellipse
                  cx="142"
                  cy="140"
                  rx="10.5"
                  ry="13"
                  transform="rotate(-20 142 140)"
                  fill="#FFFDFB"
                  stroke="#D6B5C1"
                  strokeWidth="2.2"
                />
                <circle cx="142" cy="138" r="3.4" fill="#FFD9E7" opacity="0.85" />
              </motion.g>
            </>
          )}
        </g>
      </svg>
    </div>
  );
}

/** Cute mini pastel icons for the 5 interactive note cards on Page 3 */
export type MiniNoteArtKind = 'bunny' | 'daisy' | 'heart' | 'tulip' | 'star';

export function MiniNoteArt({ kind }: { kind: MiniNoteArtKind }) {
  switch (kind) {
    case 'bunny':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <ellipse cx="18" cy="14" rx="4.2" ry="10.5" transform="rotate(-10 18 14)" fill="#FFFDFB" stroke="#D5B2BF" strokeWidth="1.7" />
          <ellipse cx="18" cy="14.5" rx="2.1" ry="6.5" transform="rotate(-10 18 14.5)" fill="#FFC8DB" />
          <ellipse cx="30" cy="14" rx="4.2" ry="10.5" transform="rotate(10 30 14)" fill="#FFFDFB" stroke="#D5B2BF" strokeWidth="1.7" />
          <ellipse cx="30" cy="14.5" rx="2.1" ry="6.5" transform="rotate(10 30 14.5)" fill="#FFC8DB" />
          <ellipse cx="24" cy="30" rx="13.5" ry="11.5" fill="#FFFDFB" stroke="#D5B2BF" strokeWidth="1.8" />
          <circle cx="19" cy="29.5" r="1.5" fill="#5A3D48" />
          <circle cx="29" cy="29.5" r="1.5" fill="#5A3D48" />
          <ellipse cx="15.2" cy="32.5" rx="2.7" ry="1.6" fill="#FFB2CC" opacity="0.8" />
          <ellipse cx="32.8" cy="32.5" rx="2.7" ry="1.6" fill="#FFB2CC" opacity="0.8" />
          <path d="M22 33 Q24 34.8 26 33" stroke="#6E4E5B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'daisy':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <circle cx="24" cy="13" r="6.2" fill="#FFFDFB" stroke="#E9C2D1" strokeWidth="1.4" />
          <circle cx="34.5" cy="20.5" r="6.2" fill="#FFFDFB" stroke="#E9C2D1" strokeWidth="1.4" />
          <circle cx="30.5" cy="32.8" r="6.2" fill="#FFFDFB" stroke="#E9C2D1" strokeWidth="1.4" />
          <circle cx="17.5" cy="32.8" r="6.2" fill="#FFFDFB" stroke="#E9C2D1" strokeWidth="1.4" />
          <circle cx="13.5" cy="20.5" r="6.2" fill="#FFFDFB" stroke="#E9C2D1" strokeWidth="1.4" />
          <circle cx="24" cy="24" r="6.2" fill="#FFE09C" stroke="#F0C772" strokeWidth="1.2" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <path
            d="M24 39.5C24 39.5 8 29.3 8 18.6C8 13.2 12.1 9.5 17 9.5C20 9.5 22.5 11.2 24 13.6C25.5 11.2 28 9.5 31 9.5C35.9 9.5 40 13.2 40 18.6C40 29.3 24 39.5 24 39.5Z"
            fill="#FFA7C6"
            stroke="#E589AA"
            strokeWidth="1.6"
          />
          <path d="M15.5 15.8C13.5 16.5 12.5 18.2 12.5 20.2" stroke="#FFF8FB" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'tulip':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <path d="M24 27 L24 41" stroke="#99CEA3" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M24 36 C18 35, 14 31, 13 27 C17 28, 21 31, 24 36 Z" fill="#B5DFBC" />
          <path d="M24 36 C30 35, 34 31, 35 27 C31 28, 27 31, 24 36 Z" fill="#B5DFBC" />
          <path
            d="M14 14 C14 23, 18.5 28, 24 28 C29.5 28, 34 23, 34 14 C31 15, 29 17, 27.5 19 C26.2 14, 24 11, 24 11 C24 11, 21.8 14, 20.5 19 C19 17, 17 15, 14 14 Z"
            fill="#FFB6D0"
            stroke="#E293B0"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <path
            d="M24 8 L28.2 18.2 L39.2 19.2 L30.8 26.4 L33.4 37.2 L24 31.4 L14.6 37.2 L17.2 26.4 L8.8 19.2 L19.8 18.2 Z"
            fill="#F9D99B"
            stroke="#DFB66E"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="20.5" cy="23.5" r="1.3" fill="#6F5134" />
          <circle cx="27.5" cy="23.5" r="1.3" fill="#6F5134" />
          <path d="M22.2 26.4 Q24 27.8 25.8 26.4" stroke="#6F5134" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
  }
}

interface PeekingBunnyProps {
  isBlushing: boolean;
  isWaving: boolean;
}

/**
 * Tiny adorable bunny peeking from behind the top edge of the apology letter card.
 * Gently blinks, blushes rosy pink with tiny hearts on "I love you so so much",
 * and waves happily when "Okay Bittu ♡" is tapped.
 */
export function PeekingBunny({ isBlushing, isWaving }: PeekingBunnyProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none relative flex items-end justify-center select-none"
      aria-hidden="true"
    >
      {/* Tiny pink hearts floating upward when bunny blushes */}
      <AnimatePresence>
        {isBlushing && (
          <div className="pointer-events-none absolute -top-6 inset-x-0 flex justify-center">
            {[
              { x: -18, delay: 0, size: 11, color: '#FF92B8' },
              { x: 16, delay: 0.25, size: 10, color: '#FFB0CC' },
              { x: 2, delay: 0.5, size: 12, color: '#F682AC' },
            ].map((h, i) => (
              <motion.svg
                key={i}
                viewBox="0 0 24 24"
                fill={h.color}
                initial={{ opacity: 0, y: 12, x: h.x, scale: 0.5 }}
                animate={{
                  opacity: [0, 0.95, 0],
                  y: [12, -16],
                  scale: [0.6, 1.05, 0.9],
                }}
                transition={{
                  duration: 2.3,
                  delay: h.delay,
                  repeat: Infinity,
                  repeatDelay: 0.7,
                  ease: 'easeOut',
                }}
                style={{ position: 'absolute', width: h.size, height: h.size }}
              >
                <path d="M12 20.6C12 20.6 3.8 15 3.8 9C3.8 6.1 6.1 4 8.7 4C10.3 4 11.4 4.9 12 6.1C12.6 4.9 13.7 4 15.3 4C17.9 4 20.2 6.1 20.2 9C20.2 15 12 20.6 12 20.6Z" />
              </motion.svg>
            ))}
          </div>
        )}
      </AnimatePresence>

      <svg viewBox="0 0 116 84" className="h-[68px] w-[96px] overflow-visible drop-shadow-[0_4px_10px_rgba(216,144,172,0.18)]" fill="none">
        <defs>
          <radialGradient id="peekCheekGrad" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor={isBlushing ? '#FF7AA8' : '#FFB2CC'}
              stopOpacity={isBlushing ? '0.96' : '0.68'}
            />
            <stop offset="100%" stopColor="#FFB2CC" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Left ear */}
        <g className="animate-ear-left">
          <ellipse cx="42" cy="24" rx="8.5" ry="20" fill="#FFFDFB" stroke="#D6B5C1" strokeWidth="2.1" />
          <ellipse cx="42" cy="25" rx="4.2" ry="13" fill="#FFC5D8" />
        </g>

        {/* Right ear */}
        <g className="animate-ear-right">
          <ellipse cx="74" cy="24" rx="8.5" ry="20" fill="#FFFDFB" stroke="#D6B5C1" strokeWidth="2.1" />
          <ellipse cx="74" cy="25" rx="4.2" ry="13" fill="#FFC5D8" />
        </g>

        {/* Cute peeking bunny head */}
        <path
          d="M27 68 C27 46, 40 36, 58 36 C76 36, 89 46, 89 68 L89 76 L27 76 Z"
          fill="#FFFDFB"
          stroke="#D6B5C1"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />

        {/* Rosy cheeks — intensify smoothly when blushing */}
        <motion.ellipse
          cx="40"
          cy="60"
          rx={isBlushing ? 8.5 : 6.2}
          ry={isBlushing ? 5.2 : 3.8}
          fill="url(#peekCheekGrad)"
          animate={{ scale: isBlushing ? [1, 1.15, 1.05] : 1 }}
          transition={{ duration: 0.55 }}
        />
        <motion.ellipse
          cx="76"
          cy="60"
          rx={isBlushing ? 8.5 : 6.2}
          ry={isBlushing ? 5.2 : 3.8}
          fill="url(#peekCheekGrad)"
          animate={{ scale: isBlushing ? [1, 1.15, 1.05] : 1 }}
          transition={{ duration: 0.55 }}
        />

        {/* Gently blinking eyes (cute happy arcs if blushing AND waving) */}
        {isWaving ? (
          <g stroke="#543843" strokeWidth="2.2" strokeLinecap="round" fill="none">
            <path d="M43 53 Q47 48.5 51 53" />
            <path d="M65 53 Q69 48.5 73 53" />
          </g>
        ) : (
          <g className="animate-bunny-blink">
            <circle cx="47" cy="53" r="3.1" fill="#543843" />
            <circle cx="46" cy="51.8" r="1.1" fill="#FFFFFF" />
            <circle cx="69" cy="53" r="3.1" fill="#543843" />
            <circle cx="68" cy="51.8" r="1.1" fill="#FFFFFF" />
          </g>
        )}

        {/* Tiny pink nose & shy sweet mouth */}
        <ellipse cx="58" cy="57.5" rx="2.5" ry="1.7" fill="#F49CB8" />
        <path
          d="M54 61.5 Q56 64 58 61.8 Q60 64 62 61.5"
          stroke="#6A4A57"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Left tiny paw resting on letter rim */}
        <ellipse cx="36" cy="75" rx="8.5" ry="5.5" fill="#FFFDFB" stroke="#D6B5C1" strokeWidth="2" />

        {/* Right tiny paw — rests on rim, then lifts and waves when "Okay Bittu ♡" is tapped */}
        <motion.g
          initial={false}
          animate={
            isWaving
              ? { y: -18, x: 9, rotate: [-14, -34, -8, -32, -12] }
              : { y: 0, x: 0, rotate: 0 }
          }
          transition={
            isWaving
              ? { duration: 0.58, ease: 'easeInOut' }
              : { duration: 0.3 }
          }
          style={{ originX: '80px', originY: '75px' }}
        >
          <ellipse cx="80" cy="75" rx="8.5" ry="5.5" fill="#FFFDFB" stroke="#D6B5C1" strokeWidth="2" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

