import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { BackgroundMusic } from './components/BackgroundMusic';
import { PastelBackground } from './components/PastelBackground';
import {
  PastelParticlesCanvas,
  type PastelParticlesHandle,
} from './components/PastelParticlesCanvas';
import { Page1Welcome } from './pages/Page1Welcome';
import { Page2Sorry } from './pages/Page2Sorry';
import { Page3LittleThings } from './pages/Page3LittleThings';
import { Page4ForBubuu } from './pages/Page4ForBubuu';
import { Page5KissForBubuu } from './pages/Page5KissForBubuu';

type PageStep = 1 | 2 | 3 | 4 | 5;

export default function App() {
  const [page, setPage] = useState<PageStep>(1);
  const [replayCount, setReplayCount] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const particlesRef = useRef<PastelParticlesHandle | null>(null);

  // Smoothly scroll back to top whenever moving to a new page on mobile
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  // Subtle parallax movement responding to mouse movement or phone tilt
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight) * 2 - 1));
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (typeof e.gamma !== 'number' || typeof e.beta !== 'number') return;
      targetX = Math.max(-1, Math.min(1, e.gamma / 34));
      targetY = Math.max(-1, Math.min(1, (e.beta - 45) / 38));
    };

    const tick = () => {
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;
      if (Math.abs(curX - targetX) > 0.002 || Math.abs(curY - targetY) > 0.002) {
        setParallax({ x: curX, y: curY });
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('deviceorientation', handleOrientation, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('deviceorientation', handleOrientation);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleReplay = () => {
    setReplayCount((c) => c + 1);
    setPage(1);
  };

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-x-hidden px-4 py-8 sm:px-6 sm:py-12">
      {/* Continuous romantic background song starting at 0:38 and looping */}
      <BackgroundMusic />

      {/* Layer 0: Calm warm cream pastel blurred shapes & corner flowers */}
      <PastelBackground />

      {/* Layer 1: Mobile-optimized animated love particles (strictly behind cards & text) */}
      <PastelParticlesCanvas ref={particlesRef} parallax={parallax} />

      {/* Layer 10: Main handmade love-letter card stage */}
      <main className="relative z-10 flex w-full max-w-[600px] flex-col items-center">
        {/* Quiet static pastel step indicator */}
        <nav
          aria-label="Surprise progress"
          className="mb-5 flex items-center justify-center gap-2"
        >
          {([1, 2, 3, 4, 5] as const).map((step) => {
            const isActive = step === page;
            const isPast = step < page;
            return (
              <span
                key={step}
                aria-current={isActive ? 'step' : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-[#F38AB0]'
                    : isPast
                      ? 'w-2 bg-[#F5B5CB]'
                      : 'w-2 bg-[#EBD6E0]'
                }`}
              />
            );
          })}
        </nav>

        <AnimatePresence mode="wait">
          {page === 1 && (
            <Page1Welcome
              key={`p1-${replayCount}`}
              onContinue={() => setPage(2)}
              particlesRef={particlesRef}
            />
          )}
          {page === 2 && (
            <Page2Sorry
              key={`p2-${replayCount}`}
              onNext={() => setPage(3)}
              particlesRef={particlesRef}
            />
          )}
          {page === 3 && (
            <Page3LittleThings
              key={`p3-${replayCount}`}
              onNext={() => setPage(4)}
              particlesRef={particlesRef}
            />
          )}
          {page === 4 && (
            <Page4ForBubuu
              key={`p4-${replayCount}`}
              onNext={() => setPage(5)}
              particlesRef={particlesRef}
            />
          )}
          {page === 5 && (
            <Page5KissForBubuu
              key={`p5-${replayCount}`}
              onReplay={handleReplay}
              particlesRef={particlesRef}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
