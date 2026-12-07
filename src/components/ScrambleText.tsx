import { useEffect, useRef, useState } from 'react';

const GLYPHS = '░▒+×/:#_@';

interface ScrambleTextProps {
  text: string;
  triggerOnHover?: boolean;
  className?: string;
}

/**
 * Razor-sharp monochrome ASCII decode effect on hover/mount.
 * Resolves quickly (~260ms) so legibility is immediate.
 */
export function ScrambleText({
  text,
  triggerOnHover = true,
  className = '',
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplay(text);
  }, [text]);

  const runDecode = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);

    const start = performance.now();
    const duration = 280;

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const locked = Math.floor(progress * text.length);

      let out = '';
      for (let i = 0; i < text.length; i++) {
        if (i < locked || text[i] === ' ') {
          out += text[i];
        } else {
          out += GLYPHS[Math.floor((now * 0.04 + i * 7) % GLYPHS.length)];
        }
      }
      setDisplay(out);

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        setDisplay(text);
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <span
      onPointerEnter={triggerOnHover ? runDecode : undefined}
      className={className}
    >
      {display}
    </span>
  );
}
