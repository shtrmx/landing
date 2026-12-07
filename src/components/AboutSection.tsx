import { motion } from 'motion/react';
import { UI_COPY } from '../data/content';
import { EASE_OUT } from '../lib/motion';

/**
 * Full-width minimalist two-column "About" section:
 * concise personal summary on the left, fuller details on the right.
 */
export function AboutSection() {
  const { about } = UI_COPY;

  return (
    <section
      id="about"
      className="relative z-10 w-full scroll-mt-20 border-b border-[var(--hairline)] bg-[var(--surface)] backdrop-blur-xl"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Short personal summary (left) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <h2 className="font-mono text-xs font-medium tracking-wider uppercase text-zinc-700 dark:text-zinc-300">
              {about.title}
            </h2>
            <p className="mt-4 text-2xl sm:text-3xl font-medium tracking-tight leading-[1.2] text-zinc-950 dark:text-zinc-50 text-balance">
              {about.lead}
            </p>
          </motion.div>

          {/* Detailed bio paragraphs (right) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.48, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-7 lg:pt-8 space-y-5"
          >
            {about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base sm:text-[17px] leading-relaxed text-zinc-900 dark:text-zinc-100"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
