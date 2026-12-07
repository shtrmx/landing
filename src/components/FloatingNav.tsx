import { AnimatePresence, motion } from 'motion/react';
import { MoonIcon, SunIcon } from '@phosphor-icons/react';
import { UI_COPY } from '../data/content';
import { DURATION, EASE_OUT, SPRING_UI } from '../lib/motion';
import { ScrambleText } from './ScrambleText';

export type SectionId = 'top' | 'about' | 'stack' | 'links';

interface FloatingNavProps {
  isDark: boolean;
  activeSection: SectionId;
  onToggleTheme: () => void;
  onNavigate: (sectionId: SectionId) => void;
}

/**
 * Fixed floating translucent header with fine frosted blur and hairline border.
 */
export function FloatingNav({
  isDark,
  activeSection,
  onToggleTheme,
  onNavigate,
}: FloatingNavProps) {
  return (
    <header className="fixed top-3 left-3 right-3 sm:top-4 sm:left-1/2 sm:-translate-x-1/2 sm:w-[calc(100%-2rem)] max-w-5xl z-40">
      <div className="h-12 px-3.5 sm:px-4 rounded-2xl border border-black/[0.09] dark:border-white/[0.14] bg-white/52 dark:bg-[#222229]/48 backdrop-blur-xl shadow-[0_10px_30px_-10px_rgba(0,0,0,0.14)] dark:shadow-[0_12px_36px_-8px_rgba(0,0,0,0.62)] flex items-center justify-between gap-3 sm:gap-8">
        {/* Brand wordmark with kinetic hover decode */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('top');
          }}
          className="font-mono text-[13px] sm:text-sm font-medium text-zinc-950 dark:text-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900 dark:focus-visible:outline-zinc-100"
        >
          <ScrambleText text="@shtrmx" />
        </a>

        {/* Minimal navigation */}
        <nav
          aria-label="Primary"
          className="flex items-center gap-1.5 sm:gap-4 font-mono text-[11px] sm:text-xs text-zinc-700 dark:text-zinc-300"
        >
          {(
            [
              { id: 'about', label: UI_COPY.nav.about },
              { id: 'stack', label: UI_COPY.nav.stack },
              { id: 'links', label: UI_COPY.nav.links },
            ] as const
          ).map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className={`relative px-2 py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:text-zinc-950 dark:hover:text-zinc-50 ${
                  isActive ? 'text-zinc-950 dark:text-zinc-50 font-medium' : ''
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="floating-nav-indicator"
                    transition={SPRING_UI}
                    className="absolute left-2 right-2 bottom-1 h-px bg-zinc-950 dark:bg-zinc-50"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Theme toggle */}
        <div className="flex items-center -mr-1.5 shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            transition={{ duration: DURATION.instant, ease: EASE_OUT }}
            onClick={onToggleTheme}
            aria-label={isDark ? UI_COPY.actions.themeLight : UI_COPY.actions.themeDark}
            title={isDark ? UI_COPY.actions.themeLight : UI_COPY.actions.themeDark}
            className="h-9 w-9 flex items-center justify-center rounded-[10px] text-zinc-900 hover:text-zinc-950 dark:text-zinc-100 dark:hover:text-zinc-50 hover:bg-zinc-950/[0.07] dark:hover:bg-zinc-50/[0.09] transition-colors duration-150 cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -25, scale: 0.85 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 25, scale: 0.85 }}
                  transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                  className="inline-flex"
                >
                  <SunIcon weight="regular" className="w-[18px] h-[18px]" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: 25, scale: 0.85 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -25, scale: 0.85 }}
                  transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                  className="inline-flex"
                >
                  <MoonIcon weight="regular" className="w-[18px] h-[18px]" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </header>
  );
}
