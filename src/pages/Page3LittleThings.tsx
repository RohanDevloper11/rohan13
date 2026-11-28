import { type MouseEvent as ReactMouseEvent, type RefObject, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LetterCard } from '../components/LetterCard';
import { NoteCard, type CuteNoteData } from '../components/NoteCard';
import { PageTransition } from '../components/PageTransition';
import { PastelButton } from '../components/PastelButton';
import type { PastelParticlesHandle } from '../components/PastelParticlesCanvas';

interface Page3LittleThingsProps {
  onNext: () => void;
  particlesRef: RefObject<PastelParticlesHandle | null>;
}

const ADORE_NOTES: CuteNoteData[] = [
  {
    id: 'smile',
    title: 'Your smile',
    message: 'Aapki smile dekhke mera mood automatically better ho jata hai',
    art: 'daisy',
    tintBg: 'linear-gradient(145deg, #FFF5F8 0%, #FFEAF2 100%)',
    openedBg: 'linear-gradient(145deg, #FFF0F6 0%, #FFE0EC 100%)',
    tintBorder: 'rgba(247, 194, 214, 0.85)',
  },
  {
    id: 'talks',
    title: 'Your little talks',
    message: 'Aapki chhoti chhoti baatein bhi mere liye bahut special hoti hain',
    art: 'bunny',
    tintBg: 'linear-gradient(145deg, #FAF6FF 0%, #F2EAFF 100%)',
    openedBg: 'linear-gradient(145deg, #F6EEFF 0%, #ECE0FF 100%)',
    tintBorder: 'rgba(218, 200, 248, 0.88)',
  },
  {
    id: 'care',
    title: 'Your care',
    message: 'Jab aap pyaar se meri fikar karti ho na it genuinely means a lot to me',
    art: 'heart',
    tintBg: 'linear-gradient(145deg, #FFF7F2 0%, #FFECE2 100%)',
    openedBg: 'linear-gradient(145deg, #FFF1EA 0%, #FFE2D6 100%)',
    tintBorder: 'rgba(248, 206, 188, 0.85)',
  },
  {
    id: 'cute-side',
    title: 'Your cute side',
    message: 'Aapke little nakhre aur pyaari si baatein mujhe bahut cute lagti hain',
    art: 'tulip',
    tintBg: 'linear-gradient(145deg, #FFF4FA 0%, #FCE6F3 100%)',
    openedBg: 'linear-gradient(145deg, #FFEDF7 0%, #FBDCEB 100%)',
    tintBorder: 'rgba(244, 192, 220, 0.85)',
  },
  {
    id: 'favorite-person',
    title: 'My favorite person',
    message: 'Chahe din kaisa bhi ho aapse baat karke kuch na kuch achha feel hota hai',
    art: 'star',
    tintBg: 'linear-gradient(145deg, #FFFBF0 0%, #FFF2DC 100%)',
    openedBg: 'linear-gradient(145deg, #FFF7E6 0%, #FFEBCC 100%)',
    tintBorder: 'rgba(244, 214, 166, 0.88)',
  },
];

export function Page3LittleThings({ onNext, particlesRef }: Page3LittleThingsProps) {
  const [openedIds, setOpenedIds] = useState<string[]>([]);
  const [everOpenedIds, setEverOpenedIds] = useState<string[]>([]);

  const handleToggleNote = (id: string, e: ReactMouseEvent<HTMLButtonElement>) => {
    const willOpen = !openedIds.includes(id);
    if (willOpen) {
      const rect = e.currentTarget.getBoundingClientRect();
      particlesRef.current?.emitButtonBurst(
        rect.left + rect.width * 0.5,
        rect.top + rect.height * 0.45
      );
    }

    setOpenedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setEverOpenedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const openedCount = everOpenedIds.length;
  const allOpened = openedCount === ADORE_NOTES.length;

  return (
    <PageTransition pageKey="page-3">
      <LetterCard className="sm:max-w-[560px]">
        <div className="text-center">
          <h1
            className="font-handwritten text-[40px] leading-[1.12] font-bold text-[#5A3946] sm:text-[48px]"
            style={{ textWrap: 'balance' }}
          >
            Little things I adore about you ♡
          </h1>

          <p className="font-rounded mt-2 text-[15px] font-medium text-[#966E7F] sm:text-[16px]">
            Tap these little notes
          </p>

          {/* Quiet unboxed progress cue in Nunito */}
          <p className="font-ui mt-2 text-[13px] font-bold tracking-wide text-[#B38698]">
            {allOpened
              ? 'All 5 little notes opened ♡'
              : `${openedCount} of ${ADORE_NOTES.length} opened`}
          </p>
        </div>

        {/* 5 interactive pastel note cards */}
        <div className="mt-5 flex flex-col gap-3.5">
          {ADORE_NOTES.map((note, idx) => (
            <NoteCard
              key={note.id}
              note={note}
              index={idx}
              isOpen={openedIds.includes(note.id)}
              onToggle={(e) => handleToggleNote(note.id, e)}
            />
          ))}
        </div>

        {/* Reveal "One last thing ♡" smoothly once all 5 cards have been opened */}
        <AnimatePresence>
          {allOpened && (
            <motion.div
              key="one-last-thing-cta"
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex justify-center pb-1"
            >
              <PastelButton
                onClick={onNext}
                onBurst={(x, y) => particlesRef.current?.emitButtonBurst(x, y)}
                className="min-w-[205px]"
              >
                One last thing ♡
              </PastelButton>
            </motion.div>
          )}
        </AnimatePresence>
      </LetterCard>
    </PageTransition>
  );
}
