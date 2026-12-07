import { useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

interface FooterWordmarkProps {
  isDark: boolean;
}

/**
 * Full-width edge-to-edge bold outlined "@SHTRMX" wordmark (stationary, zero parallax).
 * Uses optical baseline lifting on "@" so it sits flush with SHTRMX, and a solid canvas
 * interior knockout mask so variable-font overlaps never appear inside letters.
 */
export function FooterWordmark({ isDark }: FooterWordmarkProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [spot, setSpot] = useState({ x: 500, y: 100 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    setSpot({
      x: Math.max(0, Math.min(1000, nx * 1000)),
      y: Math.max(0, Math.min(196, ny * 196)),
    });
  };

  const strokeInk = isDark ? '#fafafa' : '#09090b';
  const dimInk = isDark ? 'rgba(250, 250, 250, 0.22)' : 'rgba(9, 9, 11, 0.2)';
  const midInk = isDark ? 'rgba(250, 250, 250, 0.48)' : 'rgba(9, 9, 11, 0.44)';
  const peakInk = isDark ? 'rgba(255, 255, 255, 0.84)' : 'rgba(9, 9, 11, 0.8)';

  const textStyle = {
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
    fontSize: '168px',
    fontWeight: 800,
    letterSpacing: '-0.025em',
  } as const;

  // Lift and slightly scale "@" so its bottom aligns cleanly on SHTRMX's alphabetic baseline
  const renderWordmark = () => (
    <>
      <tspan dy="-26" fontSize="138">
        @
      </tspan>
      <tspan dy="26">SHTRMX</tspan>
    </>
  );

  return (
    <div
      ref={containerRef}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHovered(false)}
      className="relative mt-6 sm:mt-8 w-full px-1 sm:px-3 select-none cursor-default"
    >
      <svg
        viewBox="0 0 1000 196"
        role="img"
        aria-label="@SHTRMX"
        className="w-full h-auto block"
      >
        <defs>
          {/* Gentle ambient monochrome sheen sweeping across the outline */}
          <linearGradient
            id="footer-wordmark-shimmer"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={dimInk} />
            <stop offset="32%" stopColor={midInk} />
            <stop offset="50%" stopColor={peakInk} />
            <stop offset="68%" stopColor={midInk} />
            <stop offset="100%" stopColor={dimInk} />
            {!reduced && (
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="-900 0"
                to="900 0"
                dur="8.5s"
                repeatCount="indefinite"
              />
            )}
          </linearGradient>

          {/* Soft pointer-tracking radial light along the outline */}
          <radialGradient
            id="footer-wordmark-spot"
            cx={spot.x}
            cy={spot.y}
            r="165"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={strokeInk} stopOpacity="0.88" />
            <stop offset="48%" stopColor={strokeInk} stopOpacity="0.4" />
            <stop offset="100%" stopColor={strokeInk} stopOpacity="0" />
          </radialGradient>

          {/* Soft restrained glow filter */}
          <filter id="footer-wordmark-glow" x="-10%" y="-25%" width="120%" height="150%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>
        </defs>

        {/* 1. Subtle ambient shimmer glow */}
        <text
          x="500"
          y="156"
          textAnchor="middle"
          dominantBaseline="alphabetic"
          fill="none"
          stroke="url(#footer-wordmark-shimmer)"
          strokeWidth="3.2"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          filter="url(#footer-wordmark-glow)"
          opacity={isDark ? 0.24 : 0.14}
          style={textStyle}
        >
          {renderWordmark()}
        </text>

        {/* 2. Base exterior thin outline (inner half masked below => 1.2px crisp outer edge) */}
        <text
          x="500"
          y="156"
          textAnchor="middle"
          dominantBaseline="alphabetic"
          fill="none"
          stroke="url(#footer-wordmark-shimmer)"
          strokeWidth="2.4"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          style={textStyle}
        >
          {renderWordmark()}
        </text>

        {/* 3. Subtle pointer-reactive glow */}
        <text
          x="500"
          y="156"
          textAnchor="middle"
          dominantBaseline="alphabetic"
          fill="none"
          stroke="url(#footer-wordmark-spot)"
          strokeWidth="4"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          filter="url(#footer-wordmark-glow)"
          className="transition-opacity duration-300"
          opacity={hovered ? (isDark ? 0.34 : 0.18) : 0}
          style={textStyle}
        >
          {renderWordmark()}
        </text>

        {/* 4. Pointer-reactive crisp highlight edge */}
        <text
          x="500"
          y="156"
          textAnchor="middle"
          dominantBaseline="alphabetic"
          fill="none"
          stroke="url(#footer-wordmark-spot)"
          strokeWidth="2.8"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="transition-opacity duration-200"
          opacity={hovered ? 0.92 : 0}
          style={textStyle}
        >
          {renderWordmark()}
        </text>

        {/* 5. Solid canvas knockout interior mask: cleanly erases all internal overlapping font contours */}
        <text
          x="500"
          y="156"
          textAnchor="middle"
          dominantBaseline="alphabetic"
          fill="var(--canvas)"
          stroke="none"
          style={textStyle}
        >
          {renderWordmark()}
        </text>
      </svg>
    </div>
  );
}
