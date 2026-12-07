import { useRef, useState, type ReactNode } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { DURATION, EASE_OUT } from '../lib/motion';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  onHoverChange?: (hovered: boolean) => void;
  delay?: number;
}

/**
 * Interactive monochrome glass card with subtle 3D spring tilt
 * and real-time radial monochrome spotlight illumination tracking the pointer.
 */
export function SpotlightCard({
  children,
  className = '',
  onClick,
  onHoverChange,
  delay = 0,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);

  const rotateX = useSpring(rawRotX, { stiffness: 260, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rawRotY, { stiffness: 260, damping: 24, mass: 0.6 });

  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, var(--spotlight-tint), transparent 72%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    mouseX.set(lx);
    mouseY.set(ly);

    if (e.pointerType === 'mouse') {
      const px = (lx / rect.width - 0.5) * 2;
      const py = (ly / rect.height - 0.5) * 2;
      rawRotX.set(-py * 1.8);
      rawRotY.set(px * 1.8);
    }
  };

  const handleEnter = () => {
    setHovered(true);
    onHoverChange?.(true);
  };

  const handleLeave = () => {
    setHovered(false);
    rawRotX.set(0);
    rawRotY.set(0);
    onHoverChange?.(false);
  };

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      whileTap={{ scale: 0.985 }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
      }}
      transition={{
        opacity: { duration: 0.45, delay, ease: EASE_OUT },
        y: { duration: 0.45, delay, ease: EASE_OUT },
        scale: { duration: DURATION.instant, ease: EASE_OUT },
      }}
      className={`group relative text-left overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] hover:bg-[var(--surface-raised)] hover:border-[var(--hairline-strong)] backdrop-blur-xl transition-[background-color,border-color] duration-150 cursor-pointer will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-zinc-100 ${className}`}
    >
      {/* Monochrome pointer-tracking spotlight sheen */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-200 ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="relative z-10 flex flex-col justify-between h-full">
        {children}
      </div>
    </motion.button>
  );
}
