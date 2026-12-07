/**
 * Unified motion tokens following Emil Kowalski's animation principles:
 * - Snappy ease-out for UI transitions (fast response, calm settle)
 * - Critically damped springs with zero superfluous bounce
 * - Compositor-only transforms and opacity
 */

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const DURATION = {
  instant: 0.12,
  fast: 0.16,
  base: 0.24,
  enter: 0.36,
} as const;

export const SPRING_UI = {
  type: 'spring' as const,
  stiffness: 440,
  damping: 36,
  mass: 0.85,
};

export const SPRING_DRAWER = {
  type: 'spring' as const,
  stiffness: 390,
  damping: 38,
  mass: 0.9,
};
