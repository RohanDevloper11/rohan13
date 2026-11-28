import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface PastelParticlesHandle {
  emitButtonBurst: (x: number, y: number) => void;
  emitEnvelopeHearts: (x: number, y: number) => void;
  emitFinalShower: (intense?: boolean) => void;
}

type ParticleKind =
  | 'pinkHeart'
  | 'lavenderHeart'
  | 'outlineHeart'
  | 'flower'
  | 'sparkle'
  | 'star'
  | 'bubble'
  | 'petal';

interface AmbientParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rotation: number;
  vRot: number;
  wobblePhase: number;
  wobbleSpeed: number;
  wobbleAmp: number;
  depth: number;
  kind: ParticleKind;
  color: string;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  maxAlpha: number;
  life: number;
  maxLife: number;
  rotation: number;
  vRot: number;
  wobblePhase: number;
  wobbleSpeed: number;
  gravity: number;
  drag: number;
  kind: ParticleKind;
  color: string;
}

const PINK_HEARTS = ['#FF9FC1', '#FFB4D0', '#F68CB4', '#FFC3DA'];
const LAVENDER_HEARTS = ['#D8C2FA', '#CBB2F6', '#E4D4FC'];
const PETAL_COLORS = ['#FFB8D2', '#FFCCDF', '#FFA6C7', '#F9C6DC'];
const STAR_COLORS = ['#FFE19C', '#FFD4E6', '#E5D2FC'];
const MAX_BURSTS = 48;

function drawHeart(ctx: CanvasRenderingContext2D, s: number) {
  const r = s * 0.55;
  ctx.beginPath();
  ctx.moveTo(0, r * 0.32);
  ctx.bezierCurveTo(0, -r * 0.28, -r, -r * 0.28, -r, r * 0.32);
  ctx.bezierCurveTo(-r, r * 0.88, 0, r * 1.32, 0, r * 1.62);
  ctx.bezierCurveTo(0, r * 1.32, r, r * 0.88, r, r * 0.32);
  ctx.bezierCurveTo(r, -r * 0.28, 0, -r * 0.28, 0, r * 0.32);
  ctx.closePath();
}

function drawFourPointSparkle(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(r * 0.18, -r * 0.18, r, 0);
  ctx.quadraticCurveTo(r * 0.18, r * 0.18, 0, r);
  ctx.quadraticCurveTo(-r * 0.18, r * 0.18, -r, 0);
  ctx.quadraticCurveTo(-r * 0.18, -r * 0.18, 0, -r);
  ctx.closePath();
}

function drawFivePointStar(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const angle = (Math.PI * i) / 5 - Math.PI / 2;
    const x = Math.cos(angle) * rad;
    const y = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawTinyFlower(ctx: CanvasRenderingContext2D, r: number, petalColor: string) {
  ctx.fillStyle = petalColor;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const angle = (Math.PI * 2 * i) / 5;
    const px = Math.cos(angle) * r * 0.56;
    const py = Math.sin(angle) * r * 0.56;
    ctx.moveTo(px + r * 0.42, py);
    ctx.arc(px, py, r * 0.42, 0, Math.PI * 2);
  }
  ctx.fill();

  ctx.fillStyle = '#FFE099';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2);
  ctx.fill();
}

// Fast flat pastel bubble with white glint (no per-frame createRadialGradient allocation)
function drawBubble(ctx: CanvasRenderingContext2D, r: number) {
  ctx.fillStyle = 'rgba(255, 212, 230, 0.36)';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.beginPath();
  ctx.arc(-r * 0.32, -r * 0.32, Math.max(1.2, r * 0.24), 0, Math.PI * 2);
  ctx.fill();
}

function drawPetal(ctx: CanvasRenderingContext2D, s: number, wobblePhase: number) {
  const flutter = 0.58 + 0.42 * Math.abs(Math.cos(wobblePhase));
  ctx.scale(flutter, 1);
  const w = s * 0.55;
  const h = s;
  ctx.beginPath();
  ctx.moveTo(0, -h * 0.55);
  ctx.bezierCurveTo(w * 1.25, -h * 0.4, w * 1.05, h * 0.45, 0, h * 0.58);
  ctx.bezierCurveTo(-w * 1.05, h * 0.42, -w * 1.15, -h * 0.36, 0, -h * 0.55);
  ctx.closePath();
}

function renderParticleShape(
  ctx: CanvasRenderingContext2D,
  kind: ParticleKind,
  size: number,
  color: string,
  wobblePhase: number
) {
  switch (kind) {
    case 'pinkHeart':
    case 'lavenderHeart':
      ctx.fillStyle = color;
      drawHeart(ctx, size);
      ctx.fill();
      break;
    case 'outlineHeart':
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      drawHeart(ctx, size);
      ctx.stroke();
      break;
    case 'flower':
      drawTinyFlower(ctx, size * 0.78, color);
      break;
    case 'sparkle':
      ctx.fillStyle = color;
      drawFourPointSparkle(ctx, size * 0.72);
      ctx.fill();
      break;
    case 'star':
      // Lightweight soft halo instead of expensive mobile ctx.shadowBlur
      ctx.fillStyle = 'rgba(255, 224, 166, 0.28)';
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.95, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = color;
      drawFivePointStar(ctx, size * 0.68);
      ctx.fill();
      break;
    case 'bubble':
      drawBubble(ctx, size * 0.7);
      break;
    case 'petal':
      ctx.fillStyle = color;
      drawPetal(ctx, size, wobblePhase);
      ctx.fill();
      break;
  }
}

export const PastelParticlesCanvas = forwardRef<PastelParticlesHandle>(
  function PastelParticlesCanvas(_props, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const ambientRef = useRef<AmbientParticle[]>([]);
    const burstsRef = useRef<BurstParticle[]>([]);
    const reducedRef = useRef(false);

    useImperativeHandle(ref, () => ({
      emitButtonBurst(x: number, y: number) {
        const isSmall = window.innerWidth < 640;
        const count = reducedRef.current ? 4 : isSmall ? 10 : 14;
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
          const speed = 1.1 + Math.random() * 2.4;
          const roll = Math.random();
          const kind: ParticleKind =
            roll < 0.45
              ? 'pinkHeart'
              : roll < 0.68
                ? 'lavenderHeart'
                : roll < 0.88
                  ? 'sparkle'
                  : 'flower';
          const color =
            kind === 'lavenderHeart'
              ? LAVENDER_HEARTS[Math.floor(Math.random() * LAVENDER_HEARTS.length)]
              : kind === 'sparkle'
                ? '#FFE099'
                : kind === 'flower'
                  ? '#FFFDFB'
                  : PINK_HEARTS[Math.floor(Math.random() * PINK_HEARTS.length)];

          burstsRef.current.push({
            x: x + (Math.random() - 0.5) * 26,
            y: y + (Math.random() - 0.5) * 14,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.1,
            size: 6.5 + Math.random() * 5,
            maxAlpha: 0.9,
            life: 0,
            maxLife: 44 + Math.random() * 22,
            rotation: (Math.random() - 0.5) * 0.5,
            vRot: (Math.random() - 0.5) * 0.04,
            wobblePhase: Math.random() * Math.PI * 2,
            wobbleSpeed: 0.06,
            gravity: 0.025,
            drag: 0.965,
            kind,
            color,
          });
        }
        if (burstsRef.current.length > MAX_BURSTS) {
          burstsRef.current.splice(0, burstsRef.current.length - MAX_BURSTS);
        }
      },

      emitEnvelopeHearts(x: number, y: number) {
        const isSmall = window.innerWidth < 640;
        const count = reducedRef.current ? 4 : isSmall ? 8 : 11;
        for (let i = 0; i < count; i++) {
          const isLavender = i % 3 === 0;
          burstsRef.current.push({
            x: x + (Math.random() - 0.5) * 42,
            y: y + (Math.random() - 0.5) * 12,
            vx: (Math.random() - 0.5) * 0.8,
            vy: -(0.75 + Math.random() * 1.1),
            size: 7 + Math.random() * 5.5,
            maxAlpha: 0.85,
            life: -i * 4,
            maxLife: 88 + Math.random() * 38,
            rotation: (Math.random() - 0.5) * 0.35,
            vRot: (Math.random() - 0.5) * 0.015,
            wobblePhase: Math.random() * Math.PI * 2,
            wobbleSpeed: 0.04,
            gravity: -0.004,
            drag: 0.992,
            kind: isLavender ? 'lavenderHeart' : i % 4 === 1 ? 'sparkle' : 'pinkHeart',
            color: isLavender
              ? LAVENDER_HEARTS[Math.floor(Math.random() * LAVENDER_HEARTS.length)]
              : i % 4 === 1
                ? '#FFE19E'
                : PINK_HEARTS[Math.floor(Math.random() * PINK_HEARTS.length)],
          });
        }
        if (burstsRef.current.length > MAX_BURSTS) {
          burstsRef.current.splice(0, burstsRef.current.length - MAX_BURSTS);
        }
      },

      emitFinalShower(intense = false) {
        const w = window.innerWidth;
        const isSmall = w < 640;
        const count = reducedRef.current
          ? 8
          : isSmall
            ? intense
              ? 22
              : 14
            : intense
              ? 34
              : 22;
        for (let i = 0; i < count; i++) {
          const roll = Math.random();
          const kind: ParticleKind =
            roll < 0.34
              ? 'pinkHeart'
              : roll < 0.52
                ? 'lavenderHeart'
                : roll < 0.72
                  ? 'flower'
                  : roll < 0.88
                    ? 'petal'
                    : 'sparkle';
          const color =
            kind === 'lavenderHeart'
              ? LAVENDER_HEARTS[Math.floor(Math.random() * LAVENDER_HEARTS.length)]
              : kind === 'flower'
                ? Math.random() < 0.5
                  ? '#FFFDFB'
                  : '#FFE6F0'
                : kind === 'petal'
                  ? PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)]
                  : kind === 'sparkle'
                    ? '#FFE199'
                    : PINK_HEARTS[Math.floor(Math.random() * PINK_HEARTS.length)];

          burstsRef.current.push({
            x: Math.random() * w,
            y: -18 - Math.random() * 140,
            vx: (Math.random() - 0.5) * 0.75,
            vy: 0.7 + Math.random() * 1.0,
            size: 7.5 + Math.random() * 6,
            maxAlpha: 0.85,
            life: 0,
            maxLife: 210 + Math.random() * 90,
            rotation: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.025,
            wobblePhase: Math.random() * Math.PI * 2,
            wobbleSpeed: 0.03,
            gravity: 0.002,
            drag: 0.998,
            kind,
            color,
          });
        }
        if (burstsRef.current.length > MAX_BURSTS) {
          burstsRef.current.splice(0, burstsRef.current.length - MAX_BURSTS);
        }
      },
    }));

    useEffect(() => {
      const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
      reducedRef.current = Boolean(mq?.matches);
      const onMotionChange = (e: MediaQueryListEvent) => {
        reducedRef.current = e.matches;
      };
      mq?.addEventListener('change', onMotionChange);

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: true });
      if (!ctx) return;

      let width = window.innerWidth;
      let height = window.innerHeight;

      // Mutable parallax state (zero React re-renders!)
      let targetX = 0;
      let targetY = 0;
      let curX = 0;
      let curY = 0;

      const handlePointerMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        targetX = Math.max(-1, Math.min(1, (e.clientX / width) * 2 - 1));
        targetY = Math.max(-1, Math.min(1, (e.clientY / height) * 2 - 1));
      };

      const handleOrientation = (e: DeviceOrientationEvent) => {
        if (typeof e.gamma !== 'number' || typeof e.beta !== 'number') return;
        targetX = Math.max(-1, Math.min(1, e.gamma / 36));
        targetY = Math.max(-1, Math.min(1, (e.beta - 45) / 40));
      };

      const createAmbientParticle = (w: number, h: number): AmbientParticle => {
        const kinds: ParticleKind[] = [
          'pinkHeart',
          'pinkHeart',
          'lavenderHeart',
          'outlineHeart',
          'flower',
          'sparkle',
          'star',
          'bubble',
          'petal',
        ];
        const kind = kinds[Math.floor(Math.random() * kinds.length)];

        let vx = (Math.random() - 0.5) * 0.32;
        let vy = -(0.18 + Math.random() * 0.32);

        if (kind === 'petal') {
          vy = 0.22 + Math.random() * 0.32;
          vx = (Math.random() - 0.5) * 0.4;
        } else if (kind === 'star' || kind === 'sparkle') {
          vx = (Math.random() < 0.5 ? -1 : 1) * (0.12 + Math.random() * 0.22);
          vy = (Math.random() - 0.5) * 0.14;
        }

        const color =
          kind === 'pinkHeart' || kind === 'outlineHeart'
            ? PINK_HEARTS[Math.floor(Math.random() * PINK_HEARTS.length)]
            : kind === 'lavenderHeart'
              ? LAVENDER_HEARTS[Math.floor(Math.random() * LAVENDER_HEARTS.length)]
              : kind === 'flower'
                ? Math.random() < 0.55
                  ? '#FFFDFB'
                  : '#FFE8F1'
                : kind === 'petal'
                  ? PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)]
                  : STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];

        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx,
          vy,
          size: kind === 'bubble' ? 5.5 + Math.random() * 6.5 : 5.5 + Math.random() * 6,
          alpha: 0.28 + Math.random() * 0.36,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.012,
          wobblePhase: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.014 + Math.random() * 0.016,
          wobbleAmp: 0.16 + Math.random() * 0.28,
          depth: 0.4 + Math.random() * 0.8,
          kind,
          color,
        };
      };

      const resize = (force = false) => {
        const nextW = window.innerWidth;
        const nextH = window.innerHeight;
        // Ignore tiny mobile browser address-bar height jiggles during scrolling
        if (!force && Math.abs(nextW - width) < 2 && Math.abs(nextH - height) < 120) {
          return;
        }
        width = nextW;
        height = nextH;

        const isSmall = width < 640;
        // Cap DPR to 1 on phones to cut mobile GPU fill-rate by 75%
        const dpr = isSmall ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = reducedRef.current ? 10 : isSmall ? 18 : 36;
        ambientRef.current = Array.from({ length: count }, () =>
          createAmbientParticle(width, height)
        );
      };

      resize(true);
      const onResize = () => resize(false);
      window.addEventListener('resize', onResize, { passive: true });
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('deviceorientation', handleOrientation, { passive: true });

      let frameId = 0;
      let isPaused = document.hidden;

      const render = () => {
        if (isPaused) {
          frameId = 0;
          return;
        }

        ctx.clearRect(0, 0, width, height);

        if (!reducedRef.current) {
          curX += (targetX - curX) * 0.06;
          curY += (targetY - curY) * 0.06;
        }
        const px = reducedRef.current ? 0 : curX;
        const py = reducedRef.current ? 0 : curY;

        // 1. Ambient drifting love particles behind cards
        const ambient = ambientRef.current;
        for (let i = 0; i < ambient.length; i++) {
          const p = ambient[i];
          if (!reducedRef.current) {
            p.wobblePhase += p.wobbleSpeed;
            p.x += p.vx + Math.sin(p.wobblePhase) * p.wobbleAmp;
            p.y += p.vy;
            p.rotation += p.vRot;

            const pad = 26;
            if (p.y < -pad) p.y = height + pad;
            if (p.y > height + pad) p.y = -pad;
            if (p.x < -pad) p.x = width + pad;
            if (p.x > width + pad) p.x = -pad;
          }

          const twinkle =
            p.kind === 'sparkle' || p.kind === 'star'
              ? 0.55 + 0.45 * Math.sin(p.wobblePhase * 1.8)
              : 1;

          ctx.save();
          ctx.globalAlpha = p.alpha * twinkle;
          ctx.translate(p.x + px * 16 * p.depth, p.y + py * 12 * p.depth);
          ctx.rotate(p.rotation);
          renderParticleShape(ctx, p.kind, p.size, p.color, p.wobblePhase);
          ctx.restore();
        }

        // 2. Interactive bursts, envelope hearts & final romantic showers
        const bursts = burstsRef.current;
        for (let i = bursts.length - 1; i >= 0; i--) {
          const b = bursts[i];
          b.life++;
          if (b.life < 0) continue;
          if (b.life >= b.maxLife || b.y > height + 50 || b.y < -220) {
            bursts.splice(i, 1);
            continue;
          }

          b.vx *= b.drag;
          b.vy = b.vy * b.drag + b.gravity;
          b.wobblePhase += b.wobbleSpeed;
          b.x += b.vx + Math.sin(b.wobblePhase) * 0.35;
          b.y += b.vy;
          b.rotation += b.vRot;

          const t = b.life / b.maxLife;
          let alpha = b.maxAlpha;
          if (t < 0.14) alpha = b.maxAlpha * (t / 0.14);
          else if (t > 0.68) alpha = b.maxAlpha * (1 - (t - 0.68) / 0.32);

          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
          ctx.translate(b.x + px * 8, b.y + py * 6);
          ctx.rotate(b.rotation);
          renderParticleShape(ctx, b.kind, b.size, b.color, b.wobblePhase);
          ctx.restore();
        }

        frameId = window.requestAnimationFrame(render);
      };

      const handleVisibilityChange = () => {
        isPaused = document.hidden;
        if (!isPaused && frameId === 0) {
          frameId = window.requestAnimationFrame(render);
        }
      };

      document.addEventListener('visibilitychange', handleVisibilityChange);
      if (!isPaused) {
        frameId = window.requestAnimationFrame(render);
      }

      return () => {
        if (frameId) window.cancelAnimationFrame(frameId);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('deviceorientation', handleOrientation);
        mq?.removeEventListener('change', onMotionChange);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
      />
    );
  }
);
