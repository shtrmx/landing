import { useEffect, useRef } from 'react';

interface AsciiBackgroundProps {
  isDark: boolean;
}

interface GridRipple {
  x: number;
  y: number;
  born: number;
  maxRadius: number;
}

const ASCII_GLYPHS = ['·', '+', '×', ':', '░', '▫'];

/**
 * Clean monochrome architectural grid background:
 * Responds to pointer hover and expands a crisp grid-cell shockwave ripple on click/tap
 * (no burst particle scatter).
 */
export function AsciiBackground({ isDark }: AsciiBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cellSize = width < 640 ? 36 : 44;

    let pointerX = -9999;
    let pointerY = -9999;
    let smoothX = -9999;
    let smoothY = -9999;
    const ripples: GridRipple[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const isMutedZone = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest('footer, #top'));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isMutedZone(e.target)) {
        pointerX = -9999;
        pointerY = -9999;
        return;
      }
      pointerX = e.clientX;
      pointerY = e.clientY;
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (isMutedZone(e.target)) return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        born: performance.now(),
        maxRadius: width < 640 ? 240 : 380,
      });
      if (ripples.length > 5) {
        ripples.shift();
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    const glyphAt = (col: number, row: number, tick: number) => {
      const hash = Math.abs((col * 73856093) ^ (row * 19349663) ^ (tick * 83492791));
      return ASCII_GLYPHS[hash % ASCII_GLYPHS.length];
    };

    const renderFrame = (now: number) => {
      const elapsed = (now - startTime) * 0.001;
      const dark = isDarkRef.current;
      const rgb = dark ? '250, 250, 252' : '12, 12, 16';

      ctx.clearRect(0, 0, width, height);

      if (pointerX > -1000) {
        if (smoothX < -1000) {
          smoothX = pointerX;
          smoothY = pointerY;
        } else {
          smoothX += (pointerX - smoothX) * 0.16;
          smoothY += (pointerY - smoothY) * 0.16;
        }
      } else {
        smoothX = -9999;
        smoothY = -9999;
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        if (now - ripples[i].born > 980) {
          ripples.splice(i, 1);
        }
      }

      const cols = Math.ceil(width / cellSize) + 1;
      const rows = Math.ceil(height / cellSize) + 1;
      const driftOffset = prefersReduced ? 0 : (elapsed * 5) % cellSize;

      // Subtle architectural square grid lines
      ctx.strokeStyle = `rgba(${rgb}, ${dark ? 0.052 : 0.042})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const x = Math.round(c * cellSize) + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 0; r <= rows; r++) {
        const y = Math.round(r * cellSize + driftOffset) - cellSize + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const slowTick = prefersReduced ? 0 : Math.floor(elapsed * 1.4);

      for (let r = 0; r <= rows; r++) {
        const cy = r * cellSize + driftOffset - cellSize * 0.5;
        if (cy < -cellSize || cy > height + cellSize) continue;

        for (let c = 0; c <= cols; c++) {
          const cx = c * cellSize + cellSize * 0.5;

          let intensity = 0;

          // Pointer proximity cell illumination
          if (smoothX > -1000) {
            const dist = Math.hypot(cx - smoothX, cy - smoothY);
            const radius = width < 640 ? 130 : 190;
            if (dist < radius) {
              const t = 1 - dist / radius;
              intensity = Math.max(intensity, t * t);
            }
          }

          // Click/tap expanding background grid ripple
          for (let k = 0; k < ripples.length; k++) {
            const rp = ripples[k];
            const progress = (now - rp.born) / 980;
            const ringRadius = progress * rp.maxRadius;
            const dist = Math.hypot(cx - rp.x, cy - rp.y);
            const band = Math.abs(dist - ringRadius);
            if (band < 48) {
              const wave = (1 - band / 48) * (1 - progress);
              intensity = Math.max(intensity, wave * 0.95);
            }
          }

          // Subtle ambient wave
          const ambient = prefersReduced
            ? 0
            : Math.sin(c * 0.42 + elapsed * 0.55) * Math.cos(r * 0.37 - elapsed * 0.4);

          if (intensity > 0.04) {
            ctx.fillStyle = `rgba(${rgb}, ${(dark ? 0.13 : 0.08) * intensity})`;
            ctx.fillRect(
              cx - cellSize * 0.5 + 1,
              cy - cellSize * 0.5 + 1,
              cellSize - 2,
              cellSize - 2
            );

            ctx.fillStyle = `rgba(${rgb}, ${(dark ? 0.65 : 0.48) * intensity})`;
            const glyph = glyphAt(c, r, slowTick + (intensity > 0.45 ? 1 : 0));
            ctx.fillText(glyph, cx, cy);
          } else if (ambient > 0.76) {
            const alpha = (ambient - 0.76) * (dark ? 0.65 : 0.45);
            ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.fillText(glyphAt(c, r, 0), cx, cy);
          }
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none"
    />
  );
}
