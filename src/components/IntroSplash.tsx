import { useEffect, useMemo, useRef } from 'react';
import { createTimeline, spring, stagger } from 'animejs';
import { UI_COPY } from '../data/content';

interface IntroSplashProps {
  visible: boolean;
  onComplete: () => void;
}

const TARGET_HANDLE = '@shtrmx';

// Exact 27x5 pixel bitmap for "@shtrmx"
const COARSE_BITMAP: string[] = [
  '0110011101010111011001010101',
  '1001010001010010010101110101',
  '1011011101110010011001010010',
  '1000000101010010010101010101',
  '0111011101010010010101010101',
];

/**
 * Precision-timed 4-stage AnimeJS v5 intro splash with zero overlap/ghosting:
 * 1. Coarse pixels condense from void into "@shtrmx"
 * 2. Resolution doubles into dense sub-pixels, dissolves cleanly into razor-sharp "@shtrmx"
 * 3. Monochrome hairline separator draws cleanly across center
 * 4. Full name slides smoothly top-to-bottom strictly out from underneath the separator
 */
export function IntroSplash({ visible, onComplete }: IntroSplashProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);

  const { coarsePixels, finePixels } = useMemo(() => {
    const coarse: { id: string; x: number; y: number; dx: number; dy: number }[] = [];
    const fine: { id: string; x: number; y: number }[] = [];

    const cell = 7;
    COARSE_BITMAP.forEach((rowStr, r) => {
      for (let c = 0; c < rowStr.length; c++) {
        if (rowStr[c] === '1') {
          const seed = (c + 3) * 41 + (r + 2) * 89;
          const angle = ((seed % 360) * Math.PI) / 180;
          const dist = 56 + (seed % 88);
          const x = c * cell;
          const y = r * cell;

          coarse.push({
            id: `c-${r}-${c}`,
            x,
            y,
            dx: Math.round(Math.cos(angle) * dist),
            dy: Math.round(Math.sin(angle) * dist),
          });

          fine.push(
            { id: `f-${r}-${c}-0`, x, y },
            { id: `f-${r}-${c}-1`, x: x + 3.5, y },
            { id: `f-${r}-${c}-2`, x, y: y + 3.5 },
            { id: `f-${r}-${c}-3`, x: x + 3.5, y: y + 3.5 }
          );
        }
      }
    });

    return { coarsePixels: coarse, finePixels: fine };
  }, []);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    if (!visible) {
      completedRef.current = false;
      return;
    }

    completedRef.current = false;
    const root = overlayRef.current;
    if (!root) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const quickTimer = window.setTimeout(finish, 260);
      return () => window.clearTimeout(quickTimer);
    }

    const coarseNodes = root.querySelectorAll<HTMLElement>('.intro-coarse-px');
    const coarseLayer = root.querySelector<HTMLElement>('.intro-coarse-layer');
    const fineLayer = root.querySelector<HTMLElement>('.intro-fine-layer');
    const fineNodes = root.querySelectorAll<HTMLElement>('.intro-fine-px');
    const textWrap = root.querySelector<HTMLElement>('.intro-wordmark');
    const charNodes = root.querySelectorAll<HTMLElement>('.intro-char');
    const separator = root.querySelector<HTMLElement>('.intro-separator');
    const nameEl = root.querySelector<HTMLElement>('.intro-name');

    coarseNodes.forEach((node) => {
      const dx = Number(node.dataset.dx || 0);
      const dy = Number(node.dataset.dy || 0);
      node.style.opacity = '0';
      node.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.45)`;
    });

    if (fineLayer) fineLayer.style.opacity = '0';
    if (textWrap) textWrap.style.opacity = '0';
    charNodes.forEach((node) => {
      node.style.opacity = '0';
      node.style.filter = 'blur(4px)';
      node.style.transform = 'scale(1.03)';
    });
    if (separator) {
      separator.style.transform = 'scaleX(0)';
      separator.style.opacity = '0';
    }
    if (nameEl) {
      nameEl.style.transform = 'translateY(-120%)';
      nameEl.style.opacity = '0';
    }

    const tl = createTimeline({
      defaults: { ease: 'outQuart' },
      onComplete: finish,
    });

    // 1. Coarse pixels assemble cleanly from void
    tl.add(
      coarseNodes,
      {
        translateX: 0,
        translateY: 0,
        scale: [1.45, 1],
        opacity: [0, 1],
        duration: 540,
        delay: stagger(7, { from: 'center' }),
        ease: spring({ bounce: 0.06, duration: 500 }),
      },
      40
    );

    // 2A. Increase pixel resolution: clean handoff from coarse to 2x2 sub-pixels
    if (fineLayer && coarseLayer) {
      tl.add(
        fineLayer,
        {
          opacity: [0, 1],
          duration: 180,
          ease: 'outQuad',
        },
        580
      );
      tl.add(
        coarseLayer,
        {
          opacity: [1, 0],
          duration: 180,
          ease: 'inOutQuad',
        },
        580
      );
      tl.add(
        fineNodes,
        {
          scale: [1, 0.55],
          opacity: [1, 0],
          duration: 280,
          delay: stagger(1.8, { from: 'first' }),
          ease: 'inOutCubic',
        },
        740
      );
    }

    // 2B. Crisp readable "@shtrmx" sharpens cleanly right as sub-pixels clear
    if (textWrap) {
      tl.add(
        textWrap,
        {
          opacity: [0, 1],
          duration: 140,
        },
        820
      );
    }
    tl.add(
      charNodes,
      {
        opacity: [0, 1],
        filter: ['blur(4px)', 'blur(0px)'],
        scale: [1.03, 1],
        duration: 320,
        delay: stagger(28, { from: 'first' }),
        ease: 'outQuart',
      },
      830
    );

    // 3. Draw monochrome separator line
    if (separator) {
      tl.add(
        separator,
        {
          scaleX: [0, 1],
          opacity: [0, 1],
          duration: 320,
          ease: 'outQuart',
        },
        1200
      );
    }

    // 4. Full name emerges smoothly top-to-bottom from underneath separator
    if (nameEl) {
      tl.add(
        nameEl,
        {
          translateY: ['-120%', '0%'],
          opacity: [0, 1],
          duration: 420,
          ease: spring({ bounce: 0.05, duration: 400 }),
        },
        1420
      );
    }

    // 5. Clean fade lift
    tl.add(
      root,
      {
        opacity: [1, 0],
        duration: 340,
        ease: 'inOutCubic',
      },
      2150
    );

    return () => {
      tl.pause();
    };
  }, [visible]);

  if (!visible) return null;

  const gridWidth = COARSE_BITMAP[0].length * 7;
  const gridHeight = COARSE_BITMAP.length * 7;

  return (
    <div
      ref={overlayRef}
      role="presentation"
      onClick={finish}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 bg-[#fafafa] dark:bg-[#0e0e11] text-zinc-950 dark:text-zinc-50 select-none cursor-pointer overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-pixel-grid text-zinc-950/[0.06] dark:text-zinc-50/[0.08]"
      />

      <div className="relative flex flex-col items-center">
        {/* Centered Morph Stage */}
        <div className="relative flex items-center justify-center h-14 w-[216px] sm:w-[240px]">
          <div
            aria-hidden="true"
            className="intro-coarse-layer absolute"
            style={{ width: `${gridWidth}px`, height: `${gridHeight}px` }}
          >
            {coarsePixels.map((px) => (
              <span
                key={px.id}
                data-dx={px.dx}
                data-dy={px.dy}
                className="intro-coarse-px absolute w-[6px] h-[6px] bg-zinc-950 dark:bg-zinc-50 will-change-transform"
                style={{ left: `${px.x}px`, top: `${px.y}px` }}
              />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="intro-fine-layer absolute opacity-0"
            style={{ width: `${gridWidth}px`, height: `${gridHeight}px` }}
          >
            {finePixels.map((px) => (
              <span
                key={px.id}
                className="intro-fine-px absolute w-[2.5px] h-[2.5px] bg-zinc-950 dark:bg-zinc-50 will-change-transform"
                style={{ left: `${px.x}px`, top: `${px.y}px` }}
              />
            ))}
          </div>

          <div className="intro-wordmark relative z-10 flex items-center justify-center font-mono text-3xl sm:text-4xl font-semibold tracking-tight opacity-0">
            {TARGET_HANDLE.split('').map((ch, idx) => (
              <span key={idx} className="intro-char inline-block will-change-transform">
                {ch}
              </span>
            ))}
          </div>
        </div>

        {/* Flush Separator Line */}
        <div
          aria-hidden="true"
          className="intro-separator mt-4 h-px w-48 sm:w-56 origin-center bg-zinc-950 dark:bg-zinc-50 opacity-0"
        />

        {/* Name emerging top-to-bottom strictly out from underneath the separator */}
        <div className="overflow-hidden pt-2.5 pb-1">
          <p className="intro-name font-mono text-xs sm:text-[13px] tracking-wide text-zinc-900 dark:text-zinc-100 will-change-transform">
            {UI_COPY.name}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
        className="absolute bottom-8 min-h-[44px] px-4 font-mono text-xs text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50 transition-colors cursor-pointer"
      >
        {UI_COPY.actions.skipIntro}
      </button>
    </div>
  );
}
