import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/**
 * Subtle Vercel-inspired architectural grid intersection crosshair
 */
export function CornerCrosshair({ className = 'w-3 h-3', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M6 0v12M0 6h12" />
    </svg>
  );
}

/**
 * Redrawn 16x16 pixel-terminal Telegram paper-plane icon with crisp negative-space wing fold
 */
export function TelegramPixelIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`pixel-crisp ${className}`}
      {...props}
    >
      <rect x="13" y="1" width="2" height="1" />
      <rect x="10" y="2" width="5" height="1" />
      <rect x="7" y="3" width="8" height="1" />
      <rect x="4" y="4" width="7" height="1" />
      <rect x="12" y="4" width="3" height="1" />
      <rect x="2" y="5" width="6" height="1" />
      <rect x="10" y="5" width="5" height="1" />
      <rect x="1" y="6" width="5" height="1" />
      <rect x="9" y="6" width="6" height="1" />
      <rect x="3" y="7" width="3" height="1" />
      <rect x="8" y="7" width="3" height="1" />
      <rect x="12" y="7" width="3" height="1" />
      <rect x="4" y="8" width="2" height="1" />
      <rect x="7" y="8" width="3" height="1" />
      <rect x="11" y="8" width="4" height="1" />
      <rect x="5" y="9" width="4" height="1" />
      <rect x="11" y="9" width="3" height="1" />
      <rect x="5" y="10" width="3" height="1" />
      <rect x="11" y="10" width="3" height="1" />
      <rect x="5" y="11" width="2" height="1" />
      <rect x="11" y="11" width="3" height="1" />
      <rect x="5" y="12" width="2" height="1" />
      <rect x="12" y="12" width="2" height="1" />
      <rect x="12" y="13" width="2" height="1" />
    </svg>
  );
}

/**
 * Redrawn 16x16 pixel-terminal GitHub Octocat silhouette with crisp eyes & curled tail
 */
export function GitHubPixelIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`pixel-crisp ${className}`}
      {...props}
    >
      {/* Cat ears */}
      <rect x="2" y="1" width="2" height="1" />
      <rect x="12" y="1" width="2" height="1" />
      <rect x="2" y="2" width="3" height="1" />
      <rect x="11" y="2" width="3" height="1" />
      {/* Upper head */}
      <rect x="2" y="3" width="12" height="1" />
      <rect x="1" y="4" width="14" height="2" />
      {/* Eye row with crisp 2x2 negative-space cutouts */}
      <rect x="1" y="6" width="3" height="2" />
      <rect x="6" y="6" width="4" height="2" />
      <rect x="12" y="6" width="3" height="2" />
      {/* Lower head */}
      <rect x="1" y="8" width="14" height="1" />
      <rect x="2" y="9" width="12" height="1" />
      <rect x="3" y="10" width="10" height="1" />
      {/* Curled tail & torso */}
      <rect x="1" y="11" width="2" height="1" />
      <rect x="5" y="11" width="6" height="1" />
      <rect x="2" y="12" width="3" height="1" />
      <rect x="6" y="12" width="4" height="1" />
      <rect x="5" y="13" width="6" height="2" />
    </svg>
  );
}

/**
 * Redrawn 16x16 pixel-terminal LeetCode angled bracket + horizontal dash emblem
 */
export function LeetCodePixelIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`pixel-crisp ${className}`}
      {...props}
    >
      {/* Upper diagonal stroke & right cap */}
      <rect x="8" y="1" width="2" height="1" />
      <rect x="7" y="2" width="4" height="1" />
      <rect x="6" y="3" width="3" height="1" />
      <rect x="10" y="3" width="2" height="1" />
      <rect x="5" y="4" width="3" height="1" />
      <rect x="11" y="4" width="2" height="1" />
      <rect x="4" y="5" width="3" height="1" />
      <rect x="3" y="6" width="3" height="1" />
      {/* Left vertex */}
      <rect x="2" y="7" width="3" height="2" />
      {/* Lower C-hook stroke */}
      <rect x="3" y="9" width="3" height="1" />
      <rect x="4" y="10" width="3" height="1" />
      <rect x="11" y="10" width="2" height="1" />
      <rect x="5" y="11" width="3" height="1" />
      <rect x="10" y="11" width="3" height="1" />
      <rect x="6" y="12" width="6" height="1" />
      <rect x="7" y="13" width="4" height="1" />
      <rect x="8" y="14" width="2" height="1" />
      {/* Signature center-right horizontal bar */}
      <rect x="7" y="7" width="7" height="2" opacity="0.55" />
    </svg>
  );
}

/**
 * Redrawn 16x16 pixel-terminal TikTok musical note with hollow head & subtle pixel echo
 */
export function TikTokPixelIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`pixel-crisp ${className}`}
      {...props}
    >
      {/* Stem & sweeping top flag */}
      <rect x="8" y="1" width="2" height="1" />
      <rect x="8" y="2" width="3" height="1" />
      <rect x="8" y="3" width="4" height="1" />
      <rect x="8" y="4" width="5" height="1" />
      <rect x="8" y="5" width="2" height="7" />
      <rect x="12" y="5" width="2" height="1" />
      {/* Hollow rounded note-head */}
      <rect x="4" y="8" width="3" height="1" />
      <rect x="3" y="9" width="4" height="1" />
      <rect x="2" y="10" width="2" height="2" />
      <rect x="2" y="12" width="3" height="1" />
      <rect x="7" y="12" width="3" height="1" />
      <rect x="3" y="13" width="6" height="1" />
      <rect x="4" y="14" width="4" height="1" />
      {/* Subtle monochrome pixel echo */}
      <rect x="7" y="2" width="1" height="5" opacity="0.36" />
      <rect x="11" y="5" width="1" height="1" opacity="0.36" />
    </svg>
  );
}

/**
 * Crisp 16x16 pixel-terminal Email envelope icon matching the 2px stroke family
 */
export function MailPixelIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`pixel-crisp ${className}`}
      {...props}
    >
      {/* Outer envelope frame */}
      <rect x="1" y="2" width="14" height="2" />
      <rect x="1" y="4" width="2" height="8" />
      <rect x="13" y="4" width="2" height="8" />
      <rect x="1" y="12" width="14" height="2" />
      {/* Inner V-flap fold */}
      <rect x="3" y="4" width="1" height="1" />
      <rect x="12" y="4" width="1" height="1" />
      <rect x="4" y="5" width="2" height="1" />
      <rect x="10" y="5" width="2" height="1" />
      <rect x="5" y="6" width="2" height="1" />
      <rect x="9" y="6" width="2" height="1" />
      <rect x="6" y="7" width="4" height="1" />
      <rect x="7" y="8" width="2" height="1" />
    </svg>
  );
}

/**
 * Monochrome pixel focus/interest indicator (3-step crisp squares)
 */
export function PixelTierMeter({
  level,
  label,
  className = '',
}: {
  level: 1 | 2 | 3;
  label?: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      title={label}
    >
      {[1, 2, 3].map((step) => (
        <span
          key={step}
          className={`inline-block w-[7px] h-[7px] transition-colors duration-150 ${
            step <= level
              ? 'bg-zinc-950 dark:bg-zinc-50'
              : 'border border-zinc-400/70 dark:border-zinc-600/80 bg-transparent'
          }`}
        />
      ))}
    </span>
  );
}
