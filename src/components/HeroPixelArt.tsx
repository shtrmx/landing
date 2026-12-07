import { useEffect, useRef } from 'react';

interface HeroPixelArtProps {
  isDark: boolean;
}

interface PixelRipple {
  x: number;
  y: number;
  born: number;
}

// Authentic 4x4 Bayer ordered dithering matrix (normalized 0..15)
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/**
 * Adaptive procedural monochrome Bayer-dithered pixel-art backdrop for the Hero.
 * Features autonomous organic pixel-terrain & celestial cluster motion plus
 * smooth real-time pointer illumination and tap elevation ripples.
 */
export function HeroPixelArt({ isDark }: HeroPixelArtProps) {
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

    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.parentElement?.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let pointerX = -9999;
    let pointerY = -9999;
    let smoothX = -9999;
    let smoothY = -9999;
    let pointerActive = false;
    const ripples: PixelRipple[] = [];

    const resize = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY >= rect.top - 40 && e.clientY <= rect.bottom + 40) {
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        pointerActive = true;
      } else {
        pointerActive = false;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (y >= 0 && y <= rect.height) {
        pointerX = x;
        pointerY = y;
        pointerActive = true;
        ripples.push({ x, y, born: performance.now() });
        if (ripples.length > 4) ripples.shift();
      }
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    const render = (now: number) => {
      const t = prefersReduced ? 0 : (now - startTime) * 0.001;
      const dark = isDarkRef.current;

      ctx.clearRect(0, 0, width, height);

      if (pointerActive) {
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
        if (now - ripples[i].born > 560) {
          ripples.splice(i, 1);
        }
      }

      const isMobile = width < 640;
      const px = isMobile ? 6 : width < 1024 ? 7 : 8;
      const gap = 1;
      const cols = Math.ceil(width / px);
      const rows = Math.ceil(height / px);
      const rgb = dark ? '250, 250, 252' : '12, 12, 16';

      // Sun/Orb focal center on right-upper quadrant (adapts on mobile to bottom-right)
      const orbX = isMobile ? width * 0.78 : width * 0.76;
      const orbY = isMobile ? height * 0.28 : height * 0.36;
      const orbR = isMobile ? Math.min(width, height) * 0.24 : Math.min(width, height) * 0.28;

      for (let r = 0; r < rows; r++) {
        const y = r * px;
        const ny = y / height;

        for (let c = 0; c < cols; c++) {
          const x = c * px;
          const nx = x / width;

          // Keep the reading zone (left on desktop, center-left on mobile) calm
          const textMask = isMobile
            ? Math.min(1, Math.max(0.18, (ny - 0.1) * 1.15 + nx * 0.35))
            : Math.min(1, Math.max(0.06, (nx - 0.18) * 1.45));

          // 1. Autonomous pixel-art layered topographic silhouettes (3 moving ridges)
          const ridge1 =
            0.72 -
            Math.sin(nx * 4.2 + t * 0.45) * 0.085 -
            Math.cos(nx * 7.8 - t * 0.28) * 0.035 -
            (isMobile ? 0 : nx * 0.12);

          const ridge2 =
            0.84 -
            Math.sin(nx * 5.6 - t * 0.62 + 1.4) * 0.06 -
            Math.cos(nx * 3.1 + t * 0.32) * 0.04;

          let field = 0;

          // Layered dithered elevation fills
          if (ny > ridge2) {
            field = Math.max(field, 0.78 - (ny - ridge2) * 1.6);
          } else if (ny > ridge1) {
            const bandDepth = (ny - ridge1) / Math.max(0.08, ridge2 - ridge1);
            field = Math.max(field, 0.56 - bandDepth * 0.24);
          }

          // Crisp highlight crest along ridge1 & ridge2
          const dRidge1 = Math.abs(ny - ridge1);
          if (dRidge1 < 0.014) {
            field = Math.max(field, 0.92);
          }
          const dRidge2 = Math.abs(ny - ridge2);
          if (dRidge2 < 0.012) {
            field = Math.max(field, 0.85);
          }

          // 2. Retro-modern geometric Bayer-dithered pixel sun/orb with breathing scanlines
          const distOrb = Math.hypot(x - orbX, y - orbY);
          if (distOrb < orbR * 1.35) {
            const norm = 1 - distOrb / (orbR * 1.35);
            const scan = Math.sin(r * 0.9 - t * 2.2) * 0.12;
            const orbIntensity = norm * norm * 0.82 + scan * norm;
            field = Math.max(field, orbIntensity);
          }

          // 3. Autonomous subtle twinkling pixel stars in upper sky
          const starHash = ((c * 374761393) ^ (r * 668265263)) >>> 0;
          if (ny < ridge1 - 0.06 && starHash % 97 === 0) {
            const twinkle = 0.45 + 0.55 * Math.sin(t * 2.1 + (starHash % 628) * 0.01);
            field = Math.max(field, twinkle * 0.65);
          }

          // 4. Subtle interactive pointer illumination
          let pointerBoost = 0;
          if (smoothX > -1000) {
            const dPtr = Math.hypot(x - smoothX, y - smoothY);
            const ptrRadius = isMobile ? 95 : 130;
            if (dPtr < ptrRadius) {
              const pNorm = 1 - dPtr / ptrRadius;
              pointerBoost = pNorm * pNorm * 0.34;
            }
          }

          // 5. Short, gentle click/tap pixel elevation ripple
          for (let k = 0; k < ripples.length; k++) {
            const rp = ripples[k];
            const progress = (now - rp.born) / 560;
            const ringR = progress * (isMobile ? 135 : 195);
            const dRp = Math.hypot(x - rp.x, y - rp.y);
            const band = Math.abs(dRp - ringR);
            if (band < 22) {
              const wave = (1 - band / 22) * (1 - progress);
              pointerBoost = Math.max(pointerBoost, wave * 0.36);
            }
          }

          const total = Math.min(1, field * textMask + pointerBoost);
          if (total <= 0.04) continue;

          // Apply 4x4 Bayer ordered dithering threshold for authentic crisp pixel-art shading
          const threshold = (BAYER_4X4[r & 3][c & 3] + 0.5) / 16;
          if (total > threshold * 0.92) {
            const bottomFade = ny > 0.84 ? Math.max(0, 1 - (ny - 0.84) / 0.16) : 1;
            const alpha =
              ((dark ? 0.18 : 0.12) + total * (dark ? 0.52 : 0.36)) * bottomFade;
            if (alpha > 0.02) {
              ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
              ctx.fillRect(x, y, px - gap, px - gap);
            }
          }
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none"
    />
  );
}
