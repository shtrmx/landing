import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  motion,
  useDragControls,
  type PanInfo,
} from 'motion/react';
import { ArrowUpRightIcon, XIcon } from '@phosphor-icons/react';
import type { StackDomain } from '../data/content';
import { STACK_DOMAINS, UI_COPY } from '../data/content';
import { DURATION, EASE_OUT, SPRING_DRAWER } from '../lib/motion';
import { PixelTierMeter } from './PixelIcons';
import { SkillCardArt } from './SkillCardArt';
import { SpotlightCard } from './SpotlightCard';
import { TechIcon } from './TechIcon';

function tierLevel(tier: StackDomain['tier']): 1 | 2 | 3 {
  if (tier === 'core') return 3;
  if (tier === 'secondary') return 2;
  return 1;
}

function interestLabel(tier: StackDomain['tier']): string {
  return `Focus level ${tierLevel(tier)} of 3`;
}

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 640px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

export function StackSection() {
  const [selectedDomain, setSelectedDomain] = useState<StackDomain | null>(null);
  const [hoveredId, setHoveredId] = useState<StackDomain['id'] | null>(null);
  const isDesktop = useIsDesktop();
  const dragControls = useDragControls();

  // Escape dismiss + body scroll lock while drawer is open
  useEffect(() => {
    if (!selectedDomain) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDomain(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedDomain]);

  const handleMobileDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 80 || info.velocity.y > 400) {
      setSelectedDomain(null);
    }
  };

  return (
    <section id="stack" className="scroll-mt-24 py-24 sm:py-32">
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="text-2xl sm:text-3xl font-medium tracking-tight text-zinc-950 dark:text-zinc-50"
      >
        {UI_COPY.sections.stackTitle}
      </motion.h2>

      {/* Spacious 6-column gallery grid with 3D spotlight tilt cards */}
      <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-6 gap-5 sm:gap-6">
        {STACK_DOMAINS.map((domain, idx) => {
          const isPrimaryRow = idx < 2;
          const spanClass = isPrimaryRow ? 'md:col-span-3' : 'md:col-span-2';
          const isHovered = hoveredId === domain.id;
          const previewTechs = domain.technologies.slice(0, 3);
          const hasMore = domain.technologies.length > 3;

          return (
            <SpotlightCard
              key={domain.id}
              onClick={() => setSelectedDomain(domain)}
              onHoverChange={(h) => setHoveredId(h ? domain.id : null)}
              delay={idx * 0.055}
              className={`p-5 sm:p-6 ${spanClass}`}
            >
              <div>
                <SkillCardArt
                  domainId={domain.id}
                  active={isHovered}
                  tall={isPrimaryRow}
                />

                {/* Clean header: Domain title on left, interest meter + arrow on right */}
                <div className="mt-5 flex items-center justify-between gap-3">
                  <h3 className="text-lg sm:text-xl font-medium text-zinc-950 dark:text-zinc-50">
                    {domain.title}
                  </h3>

                  <div className="flex items-center gap-3 shrink-0">
                    <PixelTierMeter
                      level={tierLevel(domain.tier)}
                      label={interestLabel(domain.tier)}
                    />
                    <ArrowUpRightIcon
                      weight="regular"
                      className="w-4 h-4 text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-zinc-50 transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </div>

              {/* Top 3 flagship frameworks/tools on card + "..." when more exist in drawer */}
              <ul className="mt-5 pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center gap-x-4 gap-y-2.5">
                {previewTechs.map((tech) => (
                  <li
                    key={tech}
                    className="inline-flex items-center gap-1.5 font-mono text-[13px] leading-snug text-zinc-900 dark:text-zinc-100"
                  >
                    <TechIcon
                      name={tech}
                      className="w-[15px] h-[15px] text-zinc-700 dark:text-zinc-300"
                    />
                    <span>{tech}</span>
                  </li>
                ))}
                {hasMore && (
                  <li
                    aria-hidden="true"
                    className="inline-flex items-center font-mono text-[13px] leading-snug tracking-widest text-zinc-600 dark:text-zinc-400"
                  >
                    ...
                  </li>
                )}
              </ul>
            </SpotlightCard>
          );
        })}
      </div>

      {/* Physical-Edge Drawer portaled to document.body; drag bound ONLY to header handle so mobile content scrolls natively */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedDomain && (
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="domain-drawer-title"
                className="fixed inset-0 z-[80] flex items-end sm:items-stretch sm:justify-end"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                  onClick={() => setSelectedDomain(null)}
                  className="fixed inset-0 bg-zinc-950/55 dark:bg-black/75 backdrop-blur-md"
                />

                <motion.div
                  initial={isDesktop ? { x: '100%', opacity: 0.7 } : { y: '100%', opacity: 0.92 }}
                  animate={isDesktop ? { x: 0, opacity: 1 } : { y: 0, opacity: 1 }}
                  exit={isDesktop ? { x: '100%', opacity: 0 } : { y: '100%', opacity: 0 }}
                  transition={SPRING_DRAWER}
                  drag={isDesktop ? false : 'y'}
                  dragControls={dragControls}
                  dragListener={false}
                  dragConstraints={{ top: 0 }}
                  dragElastic={{ top: 0.04, bottom: 0.35 }}
                  onDragEnd={isDesktop ? undefined : handleMobileDragEnd}
                  className="relative z-10 w-full sm:w-[460px] sm:m-4 max-h-[88svh] sm:max-h-[calc(100svh-2rem)] overflow-hidden rounded-t-[24px] sm:rounded-2xl border border-[var(--hairline-strong)] bg-white/96 dark:bg-[#141418]/96 backdrop-blur-2xl flex flex-col"
                >
                  {/* Pinned top area: swipe handle, title, and live domain animation stay fixed while scrolling */}
                  <div
                    onPointerDown={(e) => {
                      if (!isDesktop) dragControls.start(e);
                    }}
                    className="shrink-0 px-6 pt-5 pb-5 sm:px-7 sm:pt-6 sm:pb-5 border-b border-[var(--hairline)] touch-none select-none"
                  >
                    {/* Mobile swipe affordance handle */}
                    <div
                      aria-hidden="true"
                      className="sm:hidden w-10 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600 mx-auto mb-4"
                    />

                    <div className="flex items-center justify-between gap-4">
                      <h3
                        id="domain-drawer-title"
                        className="text-2xl font-medium tracking-tight text-zinc-950 dark:text-zinc-50"
                      >
                        {selectedDomain.title}
                      </h3>

                      <div className="flex items-center gap-3 shrink-0">
                        <PixelTierMeter
                          level={tierLevel(selectedDomain.tier)}
                          label={interestLabel(selectedDomain.tier)}
                        />
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.92 }}
                          transition={{ duration: DURATION.instant, ease: EASE_OUT }}
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={() => setSelectedDomain(null)}
                          aria-label={UI_COPY.drawer.close}
                          className="h-10 w-10 -mr-1.5 flex items-center justify-center rounded-xl text-zinc-800 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-zinc-50 hover:bg-zinc-950/[0.06] dark:hover:bg-zinc-50/[0.08] transition-colors duration-150 cursor-pointer"
                        >
                          <XIcon weight="regular" className="w-[18px] h-[18px]" />
                        </motion.button>
                      </div>
                    </div>

                    <div className="mt-4">
                      <SkillCardArt domainId={selectedDomain.id} active tall />
                    </div>
                  </div>

                  {/* Independently scrollable body with native touch scrolling & generous bottom inset */}
                  <div
                    data-lenis-prevent
                    className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y px-6 pt-5 pb-[max(4.5rem,calc(env(safe-area-inset-bottom)+3rem))] sm:px-7 sm:pt-6 sm:pb-8"
                  >
                    {/* Full Drawer Tech List */}
                    <div>
                      <p className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
                        {UI_COPY.drawer.stackListLabel}
                      </p>
                      <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2.5">
                        {selectedDomain.technologies.map((tech, tIdx) => (
                          <motion.li
                            key={tech}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: DURATION.base,
                              delay: 0.04 + tIdx * 0.024,
                              ease: EASE_OUT,
                            }}
                            className="inline-flex items-center gap-2 font-mono text-[13px] text-zinc-950 dark:text-zinc-50"
                          >
                            <TechIcon
                              name={tech}
                              className="w-4 h-4 text-zinc-700 dark:text-zinc-300 shrink-0"
                            />
                            <span className="truncate">{tech}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* High-contrast Production Highlights */}
                    <div className="mt-6 pt-5 border-t border-[var(--hairline)]">
                      <p className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
                        {UI_COPY.drawer.highlightsLabel}
                      </p>
                      <ul className="mt-4 space-y-3.5">
                        {selectedDomain.details.map((point, pIdx) => (
                          <motion.li
                            key={point}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: DURATION.base,
                              delay: 0.08 + pIdx * 0.032,
                              ease: EASE_OUT,
                            }}
                            className="flex items-start gap-3 text-[15px] leading-relaxed text-zinc-900 dark:text-zinc-100"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 bg-zinc-950 dark:bg-zinc-50 shrink-0"
                            />
                            <span>{point}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
