import { useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';
import { ArrowUpRightIcon } from '@phosphor-icons/react';
import type { SocialLinkItem } from '../data/content';
import { SOCIAL_LINKS, UI_COPY } from '../data/content';
import { DURATION, EASE_OUT } from '../lib/motion';
import {
  GitHubPixelIcon,
  LeetCodePixelIcon,
  MailPixelIcon,
  TelegramPixelIcon,
  TikTokPixelIcon,
} from './PixelIcons';

/**
 * Individually choreographed 16x16 pixel-art icon motion:
 * subtle autonomous idle life + distinct tactile reaction on hover/focus.
 */
function AnimatedSocialIcon({
  id,
  hovered,
}: {
  id: SocialLinkItem['id'];
  hovered: boolean;
}) {
  const reduced = useReducedMotion();
  const cls = 'w-5 h-5';

  if (id === 'telegram') {
    return (
      <motion.span
        className="inline-flex items-center justify-center"
        animate={
          reduced
            ? undefined
            : hovered
              ? { x: [0, 3.5, -2, 0.5], y: [0, -3.5, 2, -0.5], scale: [1, 1.08, 0.96, 1.04] }
              : { x: [0, 1.2, 0], y: [0, -1.2, 0], scale: 1 }
        }
        transition={
          hovered
            ? { duration: 0.52, ease: EASE_OUT }
            : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <TelegramPixelIcon className={cls} />
      </motion.span>
    );
  }

  if (id === 'github') {
    return (
      <motion.span
        className="inline-flex items-center justify-center"
        animate={
          reduced
            ? undefined
            : hovered
              ? { rotate: [0, -9, 9, -4, 0], y: [0, -2.5, 0], scale: [1, 1.1, 1] }
              : { y: [0, -1.5, 0], rotate: 0, scale: 1 }
        }
        transition={
          hovered
            ? { duration: 0.48, ease: EASE_OUT }
            : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <GitHubPixelIcon className={cls} />
      </motion.span>
    );
  }

  if (id === 'leetcode') {
    return (
      <motion.span
        className="inline-flex items-center justify-center"
        animate={
          reduced
            ? undefined
            : hovered
              ? { x: [0, -2, 2.5, 0], scale: [1, 1.12, 1.04, 1] }
              : { x: [0, 1.3, 0], scale: 1 }
        }
        transition={
          hovered
            ? { duration: 0.44, ease: EASE_OUT }
            : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <LeetCodePixelIcon className={cls} />
      </motion.span>
    );
  }

  if (id === 'email') {
    return (
      <motion.span
        className="inline-flex items-center justify-center"
        animate={
          reduced
            ? undefined
            : hovered
              ? { y: [0, -2.5, 1, 0], rotate: [0, -5, 4, 0], scale: [1, 1.1, 1] }
              : { y: [0, -1.2, 0], rotate: 0, scale: 1 }
        }
        transition={
          hovered
            ? { duration: 0.46, ease: EASE_OUT }
            : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <MailPixelIcon className={cls} />
      </motion.span>
    );
  }

  return (
    <motion.span
      className="inline-flex items-center justify-center"
      animate={
        reduced
          ? undefined
          : hovered
            ? { scale: [1, 1.16, 0.94, 1.08, 1], rotate: [0, -10, 8, -4, 0] }
            : { scale: [1, 1.06, 1, 1.03, 1], rotate: [0, -2.5, 2.5, 0] }
      }
      transition={
        hovered
          ? { duration: 0.46, ease: EASE_OUT }
          : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      <TikTokPixelIcon className={cls} />
    </motion.span>
  );
}

function SocialItemRow({
  item,
  index,
  spanFull = false,
}: {
  item: SocialLinkItem;
  index: number;
  spanFull?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const glare = useMotionTemplate`radial-gradient(200px circle at ${mx}px ${my}px, var(--spotlight-tint), transparent 72%)`;

  const isMail = item.id === 'email';

  const handleMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <motion.a
      href={item.url}
      target={isMail ? undefined : '_blank'}
      rel={isMail ? undefined : 'noopener noreferrer'}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileTap={{ scale: 0.985 }}
      onPointerMove={handleMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      transition={{
        opacity: { duration: 0.42, delay: index * 0.05, ease: EASE_OUT },
        y: { duration: 0.42, delay: index * 0.05, ease: EASE_OUT },
        scale: { duration: DURATION.instant, ease: EASE_OUT },
      }}
      className={`group relative overflow-hidden flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] hover:bg-[var(--surface-raised)] hover:border-[var(--hairline-strong)] backdrop-blur-xl transition-[background-color,border-color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-zinc-100 ${
        spanFull ? 'sm:col-span-2' : ''
      }`}
    >
      {/* Pointer-tracking monochrome glare */}
      <motion.div
        aria-hidden="true"
        style={{ background: glare }}
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-200 ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="relative z-10 flex items-center gap-3.5 min-w-0 flex-1">
        <div className="w-10 h-10 rounded-lg border border-[var(--hairline)] bg-[var(--surface-subtle)] text-zinc-950 dark:text-zinc-50 flex items-center justify-center shrink-0 overflow-hidden group-hover:bg-zinc-950 group-hover:text-zinc-50 dark:group-hover:bg-zinc-50 dark:group-hover:text-zinc-950 group-hover:border-transparent transition-colors duration-150">
          <AnimatedSocialIcon id={item.id} hovered={hovered} />
        </div>

        <div className="min-w-0">
          <div className="text-[15px] font-medium text-zinc-950 dark:text-zinc-50 truncate">
            {item.name}
          </div>
          <div className="font-mono text-xs text-zinc-700 dark:text-zinc-300 truncate">
            {item.handle}
          </div>
        </div>
      </div>

      <span className="relative z-10 h-10 w-10 flex items-center justify-center rounded-lg text-zinc-700 group-hover:text-zinc-950 dark:text-zinc-300 dark:group-hover:text-zinc-50 shrink-0 transition-colors duration-150">
        <ArrowUpRightIcon
          weight="regular"
          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </motion.a>
  );
}

/**
 * Compact Item-style social & contact links list with redrawn 16x16 pixel icons
 * and symmetrical 2x2 + full-width Email anchor layout.
 */
export function SocialSection() {
  return (
    <section id="links" className="scroll-mt-24 pt-20 pb-8 sm:pt-24 sm:pb-10 relative">
      {/* Scroll-drawn monochrome hairline divider */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
        className="absolute top-0 left-0 right-0 h-px origin-left bg-[var(--hairline-strong)]"
      />

      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="text-2xl sm:text-3xl font-medium tracking-tight text-zinc-950 dark:text-zinc-50"
      >
        {UI_COPY.sections.socialTitle}
      </motion.h2>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {SOCIAL_LINKS.map((item, idx) => (
          <SocialItemRow
            key={item.id}
            item={item}
            index={idx}
            spanFull={item.id === 'email'}
          />
        ))}
      </div>
    </section>
  );
}
