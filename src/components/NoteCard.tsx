import type { MouseEvent as ReactMouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MiniNoteArt, type MiniNoteArtKind } from './BunnyIllustration';

export interface CuteNoteData {
  id: string;
  title: string;
  message: string;
  art: MiniNoteArtKind;
  tintBg: string;
  tintBorder: string;
  openedBg: string;
}

interface NoteCardProps {
  note: CuteNoteData;
  isOpen: boolean;
  onToggle: (e: ReactMouseEvent<HTMLButtonElement>) => void;
  index: number;
}

export function NoteCard({ note, isOpen, onToggle, index }: NoteCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="note-flip-perspective w-full"
    >
      <motion.button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        whileTap={{ scale: 0.975 }}
        animate={isOpen ? { scale: [1, 1.025, 1] } : { scale: 1 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: isOpen ? note.openedBg : note.tintBg,
          borderColor: note.tintBorder,
        }}
        className={`pastel-note-card relative w-full cursor-pointer overflow-hidden rounded-[24px] border-[1.5px] px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28BB0] ${
          isOpen ? 'pastel-note-card-opened' : ''
        }`}
      >
        {/* Subtle blush corner glow when opened (pure radial gradient for 60fps mobile) */}
        {isOpen && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 -right-8 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(255,188,212,0.42)_0%,transparent_70%)]"
          />
        )}

        <div className="relative flex items-center gap-4">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-white/85 shadow-[inset_0_2px_6px_rgba(226,162,188,0.18)]">
            <MiniNoteArt kind={note.art} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-handwritten text-[28px] leading-tight font-bold text-[#5A3946]">
                {note.title}
              </h3>
              <span
                aria-hidden="true"
                className="font-ui text-xs font-bold text-[#B47E91] transition-opacity"
              >
                {isOpen ? '♡' : 'Tap'}
              </span>
            </div>

            {!isOpen && (
              <p className="font-ui mt-0.5 text-[13px] font-semibold text-[#9D7685]">
                Tap to open this little note
              </p>
            )}
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="note-content"
              initial={{ opacity: 0, height: 0, rotateX: -16 }}
              animate={{ opacity: 1, height: 'auto', rotateX: 0 }}
              exit={{ opacity: 0, height: 0, rotateX: -12 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="overflow-hidden"
            >
              <div className="mt-3.5 border-t border-[#EBBCD0]/55 pt-3">
                <p className="font-rounded text-[15.5px] leading-relaxed font-medium text-[#654552]">
                  {note.message}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
}
