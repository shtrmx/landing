import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import type { StackDomain } from '../data/content';

interface SkillCardArtProps {
  domainId: StackDomain['id'];
  active?: boolean;
  tall?: boolean;
}

interface ControllableAnimation {
  play: () => void;
  pause: () => void;
  speed?: number;
}

const CENTER_ORIGIN = {
  transformBox: 'fill-box' as const,
  transformOrigin: 'center',
};

/**
 * Precision-bounded monochrome AnimeJS v5 artworks for each skill domain.
 * Every SVG element uses fill-box center origins and bounded coordinates so
 * shapes never clip, drift off-axis, or overlap.
 */
export function SkillCardArt({
  domainId,
  active = false,
  tall = false,
}: SkillCardArtProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const animsRef = useRef<ControllableAnimation[]>([]);

  useEffect(() => {
    animsRef.current.forEach((anim) => {
      if ('speed' in anim) {
        anim.speed = active ? 1.85 : 1;
      }
    });
  }, [active]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const animations: ControllableAnimation[] = [];

    if (domainId === 'back') {
      const rings = root.querySelectorAll('.art-back-ring');
      const packets = root.querySelectorAll('.art-back-packet');
      const bars = root.querySelectorAll('.art-back-bar');
      const pulse = root.querySelectorAll('.art-back-pulse');

      animations.push(
        animate(rings, {
          rotate: [0, 360],
          duration: 10000,
          delay: stagger(700),
          loop: true,
          ease: 'linear',
        })
      );
      animations.push(
        animate(packets, {
          translateX: [0, 126],
          opacity: [0, 1, 1, 0],
          duration: 1900,
          delay: stagger(340),
          loop: true,
          ease: 'inOutCubic',
        })
      );
      animations.push(
        animate(bars, {
          scaleY: [0.35, 1, 0.45],
          opacity: [0.4, 1, 0.4],
          duration: 1500,
          delay: stagger(120, { from: 'center' }),
          loop: true,
          alternate: true,
          ease: 'inOutSine',
        })
      );
      animations.push(
        animate(pulse, {
          scale: [0.85, 1.38],
          opacity: [0.55, 0],
          duration: 2000,
          loop: true,
          ease: 'outQuart',
        })
      );
    } else if (domainId === 'infra') {
      const towers = root.querySelectorAll('.art-infra-tower');
      const matrix = root.querySelectorAll('.art-infra-matrix');
      const cells = root.querySelectorAll('.art-infra-cell');
      const signals = root.querySelectorAll('.art-infra-signal');

      animations.push(
        animate(towers, {
          translateY: [0, -3.5, 0],
          duration: 2600,
          loop: true,
          ease: 'inOutSine',
        })
      );
      animations.push(
        animate(matrix, {
          translateY: [0, -1.6, 0],
          duration: 2600,
          delay: 140,
          loop: true,
          ease: 'inOutSine',
        })
      );
      animations.push(
        animate(cells, {
          opacity: [0.22, 1, 0.22],
          scale: [0.82, 1.08, 0.82],
          duration: 1800,
          delay: stagger(80, { from: 'center' }),
          loop: true,
          ease: 'inOutQuad',
        })
      );
      animations.push(
        animate(signals, {
          strokeDashoffset: [210, 0],
          duration: 2400,
          delay: stagger(900),
          loop: true,
          ease: 'linear',
        })
      );
    } else if (domainId === 'devops') {
      const cubes = root.querySelectorAll('.art-devops-cube');
      const scanner = root.querySelectorAll('.art-devops-scan');
      const ticks = root.querySelectorAll('.art-devops-tick');

      animations.push(
        animate(cubes, {
          translateY: [0, -7, 0],
          opacity: [0.5, 1, 0.5],
          duration: 1750,
          delay: stagger(170),
          loop: true,
          ease: 'inOutQuart',
        })
      );
      animations.push(
        animate(scanner, {
          translateX: [0, 212],
          opacity: [0, 0.95, 0.95, 0],
          duration: 2400,
          loop: true,
          ease: 'inOutSine',
        })
      );
      animations.push(
        animate(ticks, {
          translateX: [0, -24],
          duration: 1100,
          loop: true,
          ease: 'linear',
        })
      );
    } else if (domainId === 'front') {
      const nodes = root.querySelectorAll('.art-front-node');
      const cursor = root.querySelectorAll('.art-front-cursor');
      const ripple = root.querySelectorAll('.art-front-ripple');
      const wire = root.querySelectorAll('.art-front-wire');

      animations.push(
        animate(nodes, {
          translateY: [-3, 3],
          duration: 2300,
          delay: stagger(280),
          loop: true,
          alternate: true,
          ease: 'inOutSine',
        })
      );
      animations.push(
        animate(cursor, {
          translateX: [0, 97, 185, 97, 0],
          translateY: [0, -20, 6, -20, 0],
          duration: 3900,
          loop: true,
          ease: 'inOutQuart',
        })
      );
      animations.push(
        animate(ripple, {
          scale: [0.6, 1.85],
          opacity: [0.75, 0],
          duration: 1950,
          loop: true,
          ease: 'outQuart',
        })
      );
      animations.push(
        animate(wire, {
          strokeDashoffset: [48, 0],
          duration: 1600,
          loop: true,
          ease: 'linear',
        })
      );
    } else if (domainId === 'llm') {
      const wave = root.querySelectorAll('.art-llm-cell');
      const beam = root.querySelectorAll('.art-llm-beam');

      animations.push(
        animate(wave, {
          translateY: [4, -4, 4],
          scale: [0.78, 1.16, 0.78],
          opacity: [0.24, 1, 0.24],
          duration: 1900,
          delay: stagger(45, { from: 'center' }),
          loop: true,
          ease: 'inOutSine',
        })
      );
      animations.push(
        animate(beam, {
          translateX: [-32, 280],
          opacity: [0, 0.28, 0],
          duration: 2700,
          loop: true,
          ease: 'inOutSine',
        })
      );
    }

    animsRef.current = animations;

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const isVisible = entries[0]?.isIntersecting ?? true;
              animations.forEach((a) => (isVisible ? a.play() : a.pause()));
            },
            { threshold: 0.04 }
          )
        : null;

    observer?.observe(root);

    return () => {
      observer?.disconnect();
      animations.forEach((a) => a.pause());
      animsRef.current = [];
    };
  }, [domainId]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`relative w-full overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--surface-subtle)] flex items-center justify-center text-zinc-950 dark:text-zinc-50 ${
        tall ? 'h-36 sm:h-40' : 'h-32 sm:h-36'
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-pixel-grid opacity-[0.1] dark:opacity-[0.15]" />

      {/* BACKEND */}
      {domainId === 'back' && (
        <svg viewBox="0 0 280 110" className="relative z-10 w-full h-full max-w-[300px] overflow-hidden pixel-crisp">
          <g transform="translate(50, 55)">
            <circle
              className="art-back-pulse"
              cx="0"
              cy="0"
              r="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              style={CENTER_ORIGIN}
            />
            <circle
              className="art-back-ring"
              cx="0"
              cy="0"
              r="26"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="6 6 2 6"
              opacity="0.6"
              style={CENTER_ORIGIN}
            />
            <circle
              className="art-back-ring"
              cx="0"
              cy="0"
              r="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeDasharray="10 5"
              opacity="0.9"
              style={CENTER_ORIGIN}
            />
            <rect x="-4.5" y="-4.5" width="9" height="9" fill="currentColor" />
          </g>

          {[32, 47, 63, 78].map((y, idx) => (
            <g key={y}>
              <line
                x1="88"
                y1={y}
                x2="224"
                y2={y}
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="2 5"
                opacity="0.28"
              />
              <rect
                className="art-back-packet"
                x="88"
                y={y - 2.5}
                width={idx % 2 === 0 ? 10 : 7}
                height="5"
                fill="currentColor"
              />
            </g>
          ))}

          <g transform="translate(234, 27)">
            {[0, 7, 14, 21, 28].map((x, idx) => (
              <rect
                key={x}
                className="art-back-bar"
                x={x}
                y={6 + (idx % 2) * 7}
                width="4"
                height={44 - (idx % 2) * 14}
                fill="currentColor"
                style={CENTER_ORIGIN}
              />
            ))}
          </g>
        </svg>
      )}

      {/* INFRA */}
      {domainId === 'infra' && (
        <svg viewBox="0 0 280 110" className="relative z-10 w-full h-full max-w-[300px] overflow-hidden pixel-crisp">
          {/* Unified server + port + signal rig: all anchor points move in exact lockstep */}
          <g className="art-infra-tower">
            {/* Static architectural server-to-server rail guides cleanly clearing the central matrix */}
            <path
              d="M 60 44 Q 140 14 220 44"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="2 4"
              opacity="0.28"
            />
            <path
              d="M 60 68 Q 140 98 220 68"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="2 4"
              opacity="0.24"
            />
            <line
              x1="60"
              y1="56"
              x2="88"
              y2="56"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="2 3"
              opacity="0.34"
            />
            <line
              x1="192"
              y1="56"
              x2="220"
              y2="56"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="2 3"
              opacity="0.34"
            />

            {/* Travelling signal pulses along upper & lower arcs */}
            <path
              className="art-infra-signal"
              d="M 60 44 Q 140 14 220 44"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="34 176"
              opacity="0.92"
            />
            <path
              className="art-infra-signal"
              d="M 220 68 Q 140 98 60 68"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeDasharray="28 182"
              opacity="0.72"
            />

            {/* Server inner connection ports locked to server faces */}
            {[
              [60, 44],
              [60, 56],
              [60, 68],
              [220, 44],
              [220, 56],
              [220, 68],
            ].map(([cx, cy]) => (
              <rect
                key={`${cx}-${cy}`}
                x={cx - 1.5}
                y={cy - 1.5}
                width="3"
                height="3"
                fill="currentColor"
                opacity="0.8"
              />
            ))}

            {/* Left & Right Isometric Server Pillars */}
            {[36, 224].map((x) => (
              <g key={x} transform={`translate(${x}, 36)`}>
                <polygon points="10,0 24,7 10,14 -4,7" fill="currentColor" opacity="0.88" />
                <polygon points="-4,7 10,14 10,40 -4,33" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.75" />
                <polygon points="10,14 24,7 24,33 10,40" fill="currentColor" opacity="0.18" stroke="currentColor" strokeWidth="1.2" />
              </g>
            ))}
          </g>

          {/* Centered non-overlapping telemetry grid moving softly with servers */}
          <g className="art-infra-matrix">
            {Array.from({ length: 3 }).map((_, r) =>
              Array.from({ length: 5 }).map((__, c) => {
                const x = 96 + c * 20;
                const y = 37 + r * 15;
                return (
                  <rect
                    key={`${r}-${c}`}
                    className="art-infra-cell"
                    x={x}
                    y={y}
                    width="8"
                    height="8"
                    fill={(r + c) % 2 === 0 ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="1.15"
                    style={CENTER_ORIGIN}
                  />
                );
              })
            )}
          </g>
        </svg>
      )}

      {/* DEVOPS */}
      {domainId === 'devops' && (
        <svg viewBox="0 0 280 110" className="relative z-10 w-full h-full max-w-[300px] overflow-hidden pixel-crisp">
          <defs>
            <clipPath id="devops-track-clip">
              <rect x="20" y="80" width="240" height="12" />
            </clipPath>
          </defs>

          {/* Pixel-exact concentric rail (y=84, h=1 -> center 84.5) and ticks (y=83, h=3 -> center 84.5) */}
          <rect x="20" y="84" width="240" height="1" fill="currentColor" opacity="0.35" />
          <g clipPath="url(#devops-track-clip)">
            <g className="art-devops-tick">
              {Array.from({ length: 13 }).map((_, i) => (
                <rect
                  key={i}
                  x={20 + i * 24}
                  y="83"
                  width="9"
                  height="3"
                  fill="currentColor"
                  opacity="0.55"
                />
              ))}
            </g>
          </g>

          {[38, 82, 126, 170, 214].map((x, i) => (
            <g key={x} className="art-devops-cube">
              <rect
                x={x}
                y={i % 2 === 0 ? 34 : 26}
                width="26"
                height={i % 2 === 0 ? 34 : 42}
                fill={i % 2 === 1 ? 'currentColor' : 'none'}
                fillOpacity={i % 2 === 1 ? 0.85 : 0}
                stroke="currentColor"
                strokeWidth="1.35"
              />
              {i % 2 === 0 && (
                <>
                  <rect x={x + 5} y="42" width="16" height="3" fill="currentColor" opacity="0.7" />
                  <rect x={x + 5} y="49" width="10" height="3" fill="currentColor" opacity="0.4" />
                  <rect x={x + 5} y="56" width="14" height="3" fill="currentColor" opacity="0.7" />
                </>
              )}
            </g>
          ))}

          <g className="art-devops-scan">
            <rect x="30" y="16" width="2" height="66" fill="currentColor" />
            <rect x="24" y="16" width="14" height="66" fill="currentColor" opacity="0.1" />
          </g>
        </svg>
      )}

      {/* FRONT */}
      {domainId === 'front' && (
        <svg viewBox="0 0 280 110" className="relative z-10 w-full h-full max-w-[300px] overflow-hidden pixel-crisp">
          <path
            className="art-front-wire"
            d="M 74 56 C 98 56, 98 34, 118 34 M 172 34 C 192 34, 192 62, 208 62"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeDasharray="6 6"
            opacity="0.55"
          />

          <g className="art-front-node">
            <rect x="22" y="36" width="52" height="40" fill="none" stroke="currentColor" strokeWidth="1.35" />
            <rect x="30" y="46" width="24" height="4" fill="currentColor" opacity="0.85" />
            <rect x="30" y="55" width="34" height="3" fill="currentColor" opacity="0.35" />
            <rect x="30" y="63" width="18" height="3" fill="currentColor" opacity="0.35" />
          </g>

          <g className="art-front-node">
            <rect
              x="118"
              y="18"
              width="54"
              height="36"
              fill="currentColor"
              fillOpacity="0.08"
              stroke="currentColor"
              strokeWidth="1.45"
            />
            <line x1="118" y1="26" x2="172" y2="26" stroke="currentColor" strokeWidth="1" opacity="0.4" />
            <rect x="123" y="21" width="3" height="2" fill="currentColor" opacity="0.75" />
            <rect x="128" y="21" width="3" height="2" fill="currentColor" opacity="0.45" />
            <circle
              className="art-front-ripple"
              cx="145"
              cy="40"
              r="9"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.7"
              style={CENTER_ORIGIN}
            />
          </g>

          <g className="art-front-node">
            <rect x="208" y="42" width="50" height="40" fill="none" stroke="currentColor" strokeWidth="1.35" />
            <rect x="216" y="52" width="32" height="4" fill="currentColor" opacity="0.8" />
            <rect x="216" y="61" width="20" height="4" fill="currentColor" opacity="0.4" />
            <rect x="216" y="70" width="28" height="4" fill="currentColor" opacity="0.25" />
          </g>

          {/* High-contrast cursor with knockout canvas halo so it stays crisp over every node */}
          <g className="art-front-cursor">
            <rect
              x="41"
              y="52"
              width="14"
              height="14"
              fill="var(--canvas)"
              fillOpacity="0.85"
              stroke="currentColor"
              strokeWidth="1.15"
              opacity="0.85"
            />
            <rect x="45" y="56" width="6" height="6" fill="currentColor" />
          </g>
        </svg>
      )}

      {/* LLM */}
      {domainId === 'llm' && (
        <svg viewBox="0 0 280 110" className="relative z-10 w-full h-full max-w-[300px] overflow-hidden pixel-crisp">
          <rect
            className="art-llm-beam"
            x="0"
            y="16"
            width="26"
            height="78"
            fill="currentColor"
            opacity="0.16"
          />

          {Array.from({ length: 13 }).map((_, col) =>
            Array.from({ length: 4 }).map((__, row) => {
              const x = 30 + col * 18;
              const y = 26 + row * 17;
              return (
                <rect
                  key={`${col}-${row}`}
                  className="art-llm-cell"
                  x={x}
                  y={y}
                  width="7"
                  height="7"
                  fill={(col + row) % 3 === 0 ? 'none' : 'currentColor'}
                  stroke="currentColor"
                  strokeWidth="1.1"
                  style={CENTER_ORIGIN}
                />
              );
            })
          )}
        </svg>
      )}
    </div>
  );
}
