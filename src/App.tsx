import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import Lenis from 'lenis';
import { ArrowDownIcon, ArrowUpRightIcon } from '@phosphor-icons/react';
import { SEO_COPY, UI_COPY } from './data/content';
import { DURATION, EASE_OUT } from './lib/motion';
import { AsciiBackground } from './components/AsciiBackground';
import { HeroPixelArt } from './components/HeroPixelArt';
import { AboutSection } from './components/AboutSection';
import { IntroSplash } from './components/IntroSplash';
import { FloatingNav, type SectionId } from './components/FloatingNav';
import { Magnetic } from './components/Magnetic';
import { ScrambleText } from './components/ScrambleText';
import { StackSection } from './components/StackSection';
import { SocialSection } from './components/SocialSection';
import { FooterWordmark } from './components/FooterWordmark';

function getInitialDark(): boolean {
  if (typeof document === 'undefined') return true;
  return document.documentElement.classList.contains('dark');
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialDark);
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<SectionId>('top');
  const lenisRef = useRef<Lenis | null>(null);

  // Page scroll progress hairline
  const { scrollYProgress } = useScroll();
  const scrollScaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 36,
    restDelta: 0.001,
  });

  // Inertial smooth scroll via Lenis (respects reduced motion)
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Sync monochrome dark/light class & storage
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.classList.toggle('light', !isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';
    try {
      window.localStorage.setItem('shtrmx-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // Keep canonical URL and English metadata synchronized
  useEffect(() => {
    document.documentElement.lang = 'en';
    document.title = SEO_COPY.title;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical && typeof window !== 'undefined') {
      canonical.href = window.location.origin + window.location.pathname;
    }
  }, []);

  // Track active section accurately using viewport coordinates
  useEffect(() => {
    const sections: Array<Exclude<SectionId, 'top'>> = ['about', 'stack', 'links'];

    const handleScroll = () => {
      const triggerLine = Math.max(140, window.innerHeight * 0.35);
      let current: SectionId = 'top';

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerLine) {
          current = id;
        }
      }

      if (
        window.scrollY > 120 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40
      ) {
        current = 'links';
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleNavigate = useCallback((sectionId: SectionId) => {
    const lenis = lenisRef.current;

    if (sectionId === 'top') {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      if (lenis) {
        lenis.scrollTo(target, { offset: -72, duration: 1.1 });
      } else {
        const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 72);
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--canvas)] text-[var(--ink-primary)] transition-colors duration-200">
        {/* Full-Page Interactive Monochrome Grid with Click/Tap Ripple (hidden under Hero & fades out before Footer) */}
        <AsciiBackground isDark={isDark} />

        {/* AnimeJS 4-Stage Loading Intro Splash */}
        <IntroSplash visible={showIntro} onComplete={() => setShowIntro(false)} />

        {/* Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollScaleX }}
          className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-zinc-950 dark:bg-zinc-50 pointer-events-none"
        />

        {/* Fixed Floating Translucent Header */}
        <FloatingNav
          isDark={isDark}
          activeSection={activeSection}
          onToggleTheme={() => setIsDark((d) => !d)}
          onNavigate={handleNavigate}
        />

        {/* Full-Screen Adaptive Pixel-Art Monochrome Hero (opaque canvas hides global grid underneath) */}
        <section
          id="top"
          className="relative z-10 min-h-svh flex items-center overflow-hidden bg-[var(--canvas)] border-b border-[var(--hairline)]"
        >
          {/* Adaptive Bayer-Dither Procedural Pixel-Art Backdrop */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <HeroPixelArt isDark={isDark} />

            {/* Soft contrast scrims keeping hero text crisp while pixel-art breathes */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#fafafa]/45 via-transparent to-[#fafafa]/90 dark:from-[#0e0e11]/40 dark:via-transparent dark:to-[#0e0e11]/90" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#fafafa]/88 via-[#fafafa]/42 to-transparent dark:from-[#0e0e11]/86 dark:via-[#0e0e11]/36 to-transparent" />
          </div>

          {/* Personal Typographic Stage */}
          <div className="relative z-10 w-full mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-28 pb-24 sm:pt-36 sm:pb-28">
            <div className="max-w-2xl">
              {/* Crisp Personal Handle Line */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DURATION.enter, delay: 0.05, ease: EASE_OUT }}
                className="font-mono text-sm text-zinc-950 dark:text-zinc-50"
              >
                <ScrambleText
                  text={UI_COPY.handle}
                  className="font-medium tracking-tight cursor-default"
                />
              </motion.div>

              {/* Monumental Personal Name Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.12, ease: EASE_OUT }}
                className="mt-6 text-[clamp(2.5rem,6.5vw,4.5rem)] font-semibold tracking-tight leading-[1.02] text-zinc-950 dark:text-zinc-50 text-balance"
              >
                {UI_COPY.heroHeadline}
              </motion.h1>

              {/* Direct First-Person Intro */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.44, delay: 0.2, ease: EASE_OUT }}
                className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-zinc-800 dark:text-zinc-200"
              >
                {UI_COPY.heroLead}
              </motion.p>

              {/* Magnetic Primary & Secondary Actions */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.44, delay: 0.28, ease: EASE_OUT }}
                className="mt-10 flex flex-wrap items-center gap-3.5"
              >
                <Magnetic strength={0.2}>
                  <a
                    href="https://t.me/shtrmx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-zinc-950 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950 font-mono text-[13px] font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>{UI_COPY.primaryCta}</span>
                    <ArrowUpRightIcon
                      weight="regular"
                      className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </Magnetic>

                <Magnetic strength={0.18}>
                  <button
                    type="button"
                    onClick={() => handleNavigate('stack')}
                    className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl border border-zinc-950/15 dark:border-white/18 bg-white/32 dark:bg-white/[0.07] hover:bg-white/52 dark:hover:bg-white/[0.12] backdrop-blur-xl text-zinc-950 dark:text-zinc-50 font-mono text-[13px] font-medium transition-[background-color,border-color] duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{UI_COPY.secondaryCta}</span>
                    <ArrowDownIcon
                      weight="regular"
                      className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-y-0.5"
                    />
                  </button>
                </Magnetic>
              </motion.div>
            </div>
          </div>

          {/* Unified Kinetic Scroll Arrow: ink flows down stem, splits outward along both wings, fades, and loops */}
          <button
            type="button"
            onClick={() => handleNavigate('about')}
            aria-label={UI_COPY.nav.about}
            className="group absolute bottom-6 left-1/2 -translate-x-1/2 z-10 h-14 w-12 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-zinc-100 rounded-full text-zinc-950 dark:text-zinc-50"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 42"
              fill="none"
              className="w-4 h-10 overflow-visible"
            >
              {/* Faint static base arrow */}
              <path
                d="M 8 2 L 8 36 M 2.5 30.5 L 8 36 L 13.5 30.5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="square"
                strokeLinejoin="miter"
                className="opacity-22 group-hover:opacity-40 transition-opacity duration-200"
              />

              {/* Shared opacity wrapper: fades smoothly to 0 while strokes stay frozen, resets invisibly */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0, 0] }}
                transition={{
                  duration: 2.1,
                  repeat: Infinity,
                  times: [0, 0.04, 0.68, 0.9, 1],
                  ease: ['easeOut', 'linear', 'easeOut', 'linear'],
                }}
              >
                {/* Stem fill accelerating down into the tip (exact length = 34) */}
                <motion.path
                  d="M 8 2 L 8 36"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="butt"
                  strokeDasharray="34 40"
                  initial={{ strokeDashoffset: 34 }}
                  animate={{ strokeDashoffset: [34, 34, 0, 0] }}
                  transition={{
                    duration: 2.1,
                    repeat: Infinity,
                    times: [0, 0.02, 0.42, 1],
                    ease: ['linear', 'easeIn', 'linear'],
                  }}
                />

                {/* Left wing snapping rapidly outward on momentum (length ~7.78) */}
                <motion.path
                  d="M 8 36 L 2.5 30.5"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="butt"
                  strokeDasharray="8.5 20"
                  initial={{ strokeDashoffset: 8.5 }}
                  animate={{ strokeDashoffset: [8.5, 8.5, 0, 0] }}
                  transition={{
                    duration: 2.1,
                    repeat: Infinity,
                    times: [0, 0.42, 0.55, 1],
                    ease: ['linear', [0.16, 1, 0.3, 1], 'linear'],
                  }}
                />

                {/* Right wing snapping symmetrically outward on momentum */}
                <motion.path
                  d="M 8 36 L 13.5 30.5"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="butt"
                  strokeDasharray="8.5 20"
                  initial={{ strokeDashoffset: 8.5 }}
                  animate={{ strokeDashoffset: [8.5, 8.5, 0, 0] }}
                  transition={{
                    duration: 2.1,
                    repeat: Infinity,
                    times: [0, 0.42, 0.55, 1],
                    ease: ['linear', [0.16, 1, 0.3, 1], 'linear'],
                  }}
                />
              </motion.g>
            </svg>
          </button>
        </section>

        {/* Full-Width About Section */}
        <AboutSection />

        {/* Main Content Column: Stack & Links */}
        <main className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <StackSection />
          <SocialSection />
        </main>

        {/* Compact smooth fade-out dissolving the interactive grid cleanly into solid canvas before the Footer */}
        <div
          aria-hidden="true"
          className="relative z-10 h-10 sm:h-12 w-full pointer-events-none bg-gradient-to-b from-transparent to-[var(--canvas)]"
        />

        {/* Full-Width Solid Canvas Footer with Outlined @SHTRMX */}
        <footer className="relative z-10 w-full bg-[var(--canvas)] border-t border-[var(--hairline)] overflow-hidden pt-8 sm:pt-10 pb-6 sm:pb-8">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 font-mono text-xs text-zinc-800 dark:text-zinc-200">
            <span>{UI_COPY.name}</span>
            <span className="tabular-nums">{new Date().getFullYear()}</span>
          </div>

          <FooterWordmark isDark={isDark} />
        </footer>
      </div>
    </MotionConfig>
  );
}
