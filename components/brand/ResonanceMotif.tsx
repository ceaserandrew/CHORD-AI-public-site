import { cn } from '@/lib/utils';

interface ResonanceMotifProps {
  variant?: 'lattice' | 'constellation' | 'arc';
  tone?: 'editorial' | 'intro';
  className?: string;
}

/**
 * Restrained 1px geometric motif derived from the CHORD Resonance Lattice.
 * Bridges the Organic Kinetic Intro and Minimalist Editorial Main Website
 * without obstructing legibility.
 */
export function ResonanceMotif({
  variant = 'arc',
  tone = 'editorial',
  className,
}: ResonanceMotifProps) {
  const strokePrimary =
    tone === 'intro' ? 'rgba(243, 241, 236, 0.24)' : 'rgba(22, 21, 19, 0.22)';
  const strokeAccent =
    tone === 'intro' ? 'rgba(198, 155, 89, 0.58)' : 'rgba(31, 58, 82, 0.48)';
  const fillNode =
    tone === 'intro' ? 'rgba(198, 155, 89, 0.78)' : 'rgba(31, 58, 82, 0.62)';

  if (variant === 'constellation') {
    return (
      <svg
        viewBox="0 0 640 240"
        fill="none"
        aria-hidden="true"
        className={cn('w-full h-auto select-none', className)}
      >
        {/* Outer autonomous clusters */}
        <circle cx="140" cy="120" r="56" stroke={strokePrimary} strokeWidth="1" />
        <circle cx="140" cy="120" r="28" stroke={strokePrimary} strokeWidth="0.75" />
        <circle cx="320" cy="112" r="76" stroke={strokePrimary} strokeWidth="1" />
        <circle cx="320" cy="112" r="40" stroke={strokePrimary} strokeWidth="0.75" />
        <circle cx="500" cy="126" r="52" stroke={strokePrimary} strokeWidth="1" />
        <circle cx="500" cy="126" r="24" stroke={strokePrimary} strokeWidth="0.75" />

        {/* Bridging resonant chords */}
        <path
          d="M 84 120 Q 230 34 396 112"
          stroke={strokeAccent}
          strokeWidth="1"
        />
        <path
          d="M 140 64 Q 320 184 500 74"
          stroke={strokePrimary}
          strokeWidth="1"
        />
        <path
          d="M 196 120 Q 350 72 552 126"
          stroke={strokeAccent}
          strokeWidth="0.9"
        />
        <line x1="24" y1="120" x2="616" y2="120" stroke={strokePrimary} strokeWidth="0.6" strokeDasharray="3 5" />

        {/* Structural vertices */}
        <circle cx="140" cy="64" r="2.5" fill={fillNode} />
        <circle cx="196" cy="120" r="2.5" fill={fillNode} />
        <circle cx="320" cy="36" r="2.5" fill={fillNode} />
        <circle cx="396" cy="112" r="2.5" fill={fillNode} />
        <circle cx="500" cy="74" r="2.5" fill={fillNode} />
        <circle cx="552" cy="126" r="2.5" fill={fillNode} />
      </svg>
    );
  }

  if (variant === 'lattice') {
    return (
      <svg
        viewBox="0 0 720 180"
        fill="none"
        aria-hidden="true"
        className={cn('w-full h-auto select-none', className)}
      >
        {/* Geometric grid lines transitioning smoothly into organic sine chords */}
        <line x1="0" y1="45" x2="720" y2="45" stroke={strokePrimary} strokeWidth="0.75" />
        <line x1="0" y1="90" x2="720" y2="90" stroke={strokePrimary} strokeWidth="0.75" />
        <line x1="0" y1="135" x2="720" y2="135" stroke={strokePrimary} strokeWidth="0.75" />
        {[90, 180, 270, 360, 450, 540, 630].map((x) => (
          <line
            key={x}
            x1={x}
            y1="16"
            x2={x}
            y2="164"
            stroke={strokePrimary}
            strokeWidth="0.65"
          />
        ))}
        <path
          d="M 0 90 C 120 26, 240 154, 360 90 C 480 26, 600 154, 720 90"
          stroke={strokeAccent}
          strokeWidth="1.1"
        />
        <path
          d="M 0 90 C 180 148, 360 32, 540 132 C 620 170, 680 112, 720 90"
          stroke={strokePrimary}
          strokeWidth="0.9"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 960 120"
      fill="none"
      aria-hidden="true"
      className={cn('w-full h-auto select-none', className)}
    >
      <line x1="0" y1="60" x2="960" y2="60" stroke={strokePrimary} strokeWidth="0.75" />
      <path
        d="M 0 60 Q 240 8 480 60 T 960 60"
        stroke={strokeAccent}
        strokeWidth="1"
      />
      <path
        d="M 0 60 Q 240 112 480 60 T 960 60"
        stroke={strokePrimary}
        strokeWidth="0.85"
      />
      <circle cx="480" cy="60" r="3" fill={fillNode} />
    </svg>
  );
}
