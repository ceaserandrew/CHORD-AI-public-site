import Image, { type StaticImageData } from 'next/image';
import { cn } from '@/lib/utils';
import type {
  ShowcaseGradientPreset,
  ShowcaseImageKey,
  ShowcaseImageOverlay,
  ShowcaseSvgPreset,
  ShowcaseVisual,
} from '@/lib/homeShowcase';

import horizonGridImg from '../../src/assets/images/chord_horizon_grid_1798342482374.jpg';
import deskHandsImg from '../../src/assets/images/chord_desk_hands_1798342484806.jpg';
import storyFieldSensorImg from '../../src/assets/images/story_field_sensor_1798342484900.jpg';
import storyLabScientistImg from '../../src/assets/images/story_lab_scientist_1798342486069.jpg';
import storyParkDuoImg from '../../src/assets/images/story_park_duo_1798342487251.jpg';
import researchSplitWorldImg from '../../src/assets/images/research_split_world_1798342487556.jpg';

const IMAGE_REGISTRY: Record<ShowcaseImageKey, StaticImageData> = {
  'horizon-grid': horizonGridImg,
  'desk-hands': deskHandsImg,
  'story-field-sensor': storyFieldSensorImg,
  'story-lab-scientist': storyLabScientistImg,
  'story-park-duo': storyParkDuoImg,
  'research-split-world': researchSplitWorldImg,
};

const OBJECT_POSITION_CLASS: Record<string, string> = {
  'center 20%': 'object-[center_20%]',
  'center 22%': 'object-[center_22%]',
  'center 25%': 'object-[center_25%]',
};

const GRADIENT_BG_CLASS: Record<ShowcaseGradientPreset, string> = {
  'violet-apricot':
    'bg-[radial-gradient(120%_80%_at_72%_8%,#f7b892_0%,rgba(247,184,146,0.72)_28%,rgba(169,114,219,0.35)_56%,transparent_78%),radial-gradient(110%_90%_at_18%_85%,#8449d6_0%,#9b64e0_44%,#c79bef_100%),linear-gradient(148deg,#f3b58e_0%,#9f67dc_56%,#7f44cf_100%)]',
  'deep-teal':
    'bg-[radial-gradient(115%_85%_at_88%_92%,#5de0cf_0%,rgba(45,196,184,0.55)_36%,transparent_70%),radial-gradient(95%_95%_at_18%_22%,#007d8c_0%,#006684_48%,#02577a_100%),linear-gradient(135deg,#008b8b_0%,#006c8e_52%,#2ec4b6_100%)]',
  'turquoise-silk':
    'bg-[radial-gradient(130%_90%_at_15%_15%,#37c7c0_0%,rgba(36,193,188,0.7)_42%,transparent_75%),radial-gradient(100%_80%_at_85%_82%,#1ca9b8_0%,#0c94a8_52%,#16b5b4_100%),linear-gradient(128deg,#27c0b8_0%,#0b96a8_52%,#31cbc4_100%)]',
  'periwinkle-mist':
    'bg-[radial-gradient(115%_90%_at_16%_18%,#a699f8_0%,rgba(151,141,245,0.65)_40%,transparent_72%),radial-gradient(100%_90%_at_82%_84%,#6a84f5_0%,#7d7ff0_50%,#9a96f6_100%),linear-gradient(140deg,#a79bf8_0%,#747ae9_54%,#7e9bf8_100%)]',
  'lavender-cobalt':
    'bg-[radial-gradient(110%_95%_at_86%_86%,#1f6ef4_0%,rgba(56,114,245,0.72)_42%,transparent_74%),radial-gradient(105%_95%_at_16%_18%,#b69bf9_0%,#928ef5_48%,#7782f2_100%),linear-gradient(135deg,#baa2fa_0%,#8388f4_52%,#2e78f6_100%)]',
  'coral-orchid':
    'bg-[radial-gradient(110%_95%_at_12%_82%,#ff7635_0%,rgba(255,118,53,0.74)_36%,transparent_72%),radial-gradient(110%_95%_at_82%_20%,#a564e6_0%,#ba78ea_48%,#d28ed6_100%),linear-gradient(135deg,#d780c4_0%,#aa6ce6_48%,#f87d44_100%)]',
};

function ImageEditorialOverlay({ overlay }: { overlay: ShowcaseImageOverlay }) {
  if (overlay.variant === 'top-left-brand' && overlay.topText) {
    return (
      <div className="pointer-events-none absolute left-0 top-0 rounded-br-xl bg-[#fafafa] px-5 py-3.5 sm:px-7 sm:py-5">
        <span className="block font-sans text-xl font-semibold leading-none tracking-[-0.03em] text-[#0D0D0D] sm:text-[1.75rem]">
          {overlay.topText}
        </span>
      </div>
    );
  }

  if (overlay.variant === 'top-bottom-editorial') {
    return (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/52 via-transparent to-black/62"
        />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between px-5 py-5 text-center sm:py-6">
          {overlay.topText ? (
            <span className="font-sans text-lg font-medium tracking-[-0.02em] text-white drop-shadow-[0_1px_10px_rgba(0,0,0,0.48)] sm:text-[1.25rem]">
              {overlay.topText}
            </span>
          ) : (
            <span />
          )}
          {overlay.bottomText ? (
            <span className="font-sans text-lg font-medium tracking-[-0.02em] text-white drop-shadow-[0_1px_10px_rgba(0,0,0,0.48)] sm:text-[1.25rem]">
              {overlay.bottomText}
            </span>
          ) : null}
        </div>
      </>
    );
  }

  if (overlay.variant === 'center-caption' && overlay.centerText) {
    return (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-black/35 to-black/18"
        />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 text-center">
          <span className="font-sans text-[13px] font-medium tracking-[-0.015em] text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)] sm:text-sm">
            {overlay.centerText}
          </span>
        </div>
      </>
    );
  }

  return null;
}

function ProceduralSvgPlate({
  preset,
  ariaLabel,
}: {
  preset: ShowcaseSvgPreset;
  ariaLabel: string;
}) {
  if (preset === 'azure-listening') {
    return (
      <div
        role="img"
        aria-label={ariaLabel}
        className="relative h-full w-full overflow-hidden bg-[linear-gradient(162deg,#3390ff_0%,#57b5ff_52%,#74dcff_100%)]"
      >
        <svg
          viewBox="0 0 400 260"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="azureGlow" cx="50%" cy="42%" r="48%">
              <stop offset="0%" stopColor="#e8f6ff" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#85cbff" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#3c9cff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="cloudRim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#72beff" stopOpacity="0.4" />
            </linearGradient>
            <filter id="softHalo" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
          </defs>

          <ellipse cx="200" cy="108" rx="135" ry="95" fill="url(#azureGlow)" />

          <g transform="translate(200 100)">
            <circle cx="-18" cy="-16" r="34" fill="#9cd3ff" opacity="0.7" filter="url(#softHalo)" />
            <circle cx="20" cy="-12" r="32" fill="#d9f0ff" opacity="0.75" filter="url(#softHalo)" />
            <circle cx="14" cy="20" r="30" fill="#6fbaff" opacity="0.72" filter="url(#softHalo)" />
            <circle cx="-16" cy="18" r="31" fill="#bde4ff" opacity="0.7" filter="url(#softHalo)" />

            <path
              d="M -22,-36 C -4,-48 16,-44 28,-28 C 46,-18 48,6 34,22 C 30,42 8,48 -10,38 C -32,42 -48,24 -42,4 C -50,-16 -38,-34 -22,-36 Z"
              fill="#62b5ff"
              fillOpacity="0.55"
              stroke="url(#cloudRim)"
              strokeWidth="2.5"
            />
            <path
              d="M -11,-17 L 19,-1 L -11,16 Z"
              fill="#0d1b2a"
              stroke="#0d1b2a"
              strokeWidth="5"
              strokeLinejoin="round"
            />
          </g>

          <g transform="translate(106 168)">
            <rect
              x="0"
              y="0"
              width="188"
              height="44"
              rx="22"
              fill="#ffffff"
              fillOpacity="0.34"
              stroke="#ffffff"
              strokeOpacity="0.55"
              strokeWidth="1.25"
            />
            <text
              x="76"
              y="27"
              textAnchor="middle"
              fill="#11324d"
              fillOpacity="0.78"
              fontFamily="DM Sans, sans-serif"
              fontSize="16"
              fontWeight="500"
              letterSpacing="-0.02em"
            >
              Listening
            </text>
            <circle cx="162" cy="22" r="11" fill="#0d1b2a" fillOpacity="0.82" />
            <circle cx="162" cy="22" r="3.5" fill="#d9f0ff" />
          </g>
        </svg>
      </div>
    );
  }

  if (preset === 'scientific-mesh') {
    return (
      <div
        role="img"
        aria-label={ariaLabel}
        className="relative h-full w-full overflow-hidden bg-[#f8fbfa]"
      >
        <svg
          viewBox="0 0 240 240"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <pattern id="fineGrid" width="8" height="8" patternUnits="userSpaceOnUse">
              <path
                d="M 8 0 L 0 0 0 8"
                fill="none"
                stroke="#1c7a69"
                strokeOpacity="0.22"
                strokeWidth="0.6"
              />
            </pattern>
            <pattern id="coarseGrid" width="16" height="16" patternUnits="userSpaceOnUse">
              <path
                d="M 16 0 L 0 0 0 16"
                fill="none"
                stroke="#0f5e50"
                strokeOpacity="0.25"
                strokeWidth="0.75"
              />
            </pattern>
            <linearGradient id="meshSurface" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0a5b4f" />
              <stop offset="65%" stopColor="#147a69" />
              <stop offset="100%" stopColor="#65d49c" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="94" height="142" fill="url(#fineGrid)" />
          <rect x="6" y="10" width="76" height="44" rx="2" fill="#0b5548" />
          <path
            d="M 12 24 Q 18 16 24 24 T 36 24 T 48 24 T 60 24 T 72 24"
            fill="none"
            stroke="#9ef2b8"
            strokeWidth="1.35"
          />
          <path
            d="M 12 40 Q 17 33 22 40 T 32 40 T 42 40 T 52 40 T 62 40 T 72 40"
            fill="none"
            stroke="#d8ffe3"
            strokeWidth="1.2"
          />

          <rect x="94" y="0" width="146" height="196" fill="url(#meshSurface)" />
          {Array.from({ length: 16 }).map((_, idx) => {
            const offset = idx * 10;
            return (
              <path
                key={`wave-h-${idx}`}
                d={`M 94 ${14 + offset} C 132 ${offset - 16}, 168 ${44 + offset}, 240 ${16 + offset}`}
                fill="none"
                stroke="#bdfce0"
                strokeOpacity={0.34 + (idx % 3) * 0.12}
                strokeWidth="0.8"
              />
            );
          })}
          {Array.from({ length: 12 }).map((_, idx) => {
            const x = 104 + idx * 12;
            return (
              <path
                key={`wave-v-${idx}`}
                d={`M ${x} 0 C ${x - 14} 66, ${x + 16} 126, ${x - 4} 196`}
                fill="none"
                stroke="#7ef0c2"
                strokeOpacity="0.28"
                strokeWidth="0.7"
              />
            );
          })}

          <rect x="200" y="12" width="34" height="58" fill="#c7fa93" fillOpacity="0.92" />
          <rect x="200" y="12" width="34" height="58" fill="url(#fineGrid)" />

          <rect x="0" y="142" width="174" height="98" fill="#ffffff" />
          <rect x="174" y="196" width="66" height="44" fill="url(#coarseGrid)" />
          <g transform="translate(24 154)" fill="none" stroke="#188773" strokeWidth="0.85">
            {Array.from({ length: 9 }).map((_, i) => (
              <path
                key={`saddle-${i}`}
                d={`M ${8 + i * 12} ${42 - i * 2} C ${28 + i * 10} ${6 + i * 3}, ${66 + i * 7} ${56 - i * 4}, ${102 + i * 3} ${24 + i * 5}`}
                strokeOpacity="0.72"
              />
            ))}
            <path
              d="M 10 46 Q 68 8 124 58"
              stroke="#68d67a"
              strokeWidth="1.4"
              strokeOpacity="0.9"
            />
          </g>
        </svg>
      </div>
    );
  }

  if (preset === 'solar-horizon') {
    return (
      <div
        role="img"
        aria-label={ariaLabel}
        className="relative h-full w-full overflow-hidden bg-[#0c0a08]"
      >
        <svg
          viewBox="0 0 240 240"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="amberSky" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#5b2809" />
              <stop offset="48%" stopColor="#b95a14" />
              <stop offset="86%" stopColor="#e58c28" />
              <stop offset="100%" stopColor="#f5c05e" />
            </linearGradient>
            <radialGradient id="sunBurst" cx="50%" cy="56%" r="36%">
              <stop offset="0%" stopColor="#fff9e2" stopOpacity="1" />
              <stop offset="22%" stopColor="#ffd374" stopOpacity="0.9" />
              <stop offset="56%" stopColor="#d9711a" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#5b2809" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="planetDark" cx="50%" cy="18%" r="70%">
              <stop offset="0%" stopColor="#261f18" />
              <stop offset="35%" stopColor="#12100d" />
              <stop offset="100%" stopColor="#080706" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="240" height="165" fill="url(#amberSky)" />
          <ellipse cx="120" cy="130" rx="115" ry="75" fill="url(#sunBurst)" />
          <ellipse cx="120" cy="242" rx="188" ry="118" fill="url(#planetDark)" />
          <path
            d="M 18 158 Q 120 112 222 158"
            fill="none"
            stroke="#ffd47f"
            strokeOpacity="0.58"
            strokeWidth="1.5"
          />
          <circle cx="120" cy="133" r="6" fill="#fffbe8" />
        </svg>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className="relative h-full w-full overflow-hidden bg-[radial-gradient(90%_85%_at_50%_48%,#77777d_0%,#4e4e54_55%,#37373c_100%)]"
    >
      <svg
        viewBox="0 0 320 320"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="sphereShade" cx="44%" cy="38%" r="54%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
            <stop offset="60%" stopColor="#cfd4dd" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#1b1c20" stopOpacity="0.45" />
          </radialGradient>
        </defs>

        <g transform="translate(160 162)">
          <circle cx="0" cy="0" r="68" fill="url(#sphereShade)" />
          <circle
            cx="0"
            cy="0"
            r="68"
            fill="none"
            stroke="#f4f4f6"
            strokeOpacity="0.48"
            strokeWidth="1"
          />
          <ellipse cx="0" cy="0" rx="68" ry="22" fill="none" stroke="#f4f4f6" strokeOpacity="0.34" strokeWidth="0.9" />
          <ellipse cx="0" cy="0" rx="68" ry="44" fill="none" stroke="#f4f4f6" strokeOpacity="0.24" strokeWidth="0.8" />
          <ellipse cx="0" cy="0" rx="26" ry="68" fill="none" stroke="#f4f4f6" strokeOpacity="0.36" strokeWidth="0.9" />
          <ellipse cx="0" cy="0" rx="48" ry="68" fill="none" stroke="#f4f4f6" strokeOpacity="0.24" strokeWidth="0.8" />
          <polygon
            points="0,-58 50,-28 50,28 0,58 -50,28 -50,-28"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.62"
            strokeWidth="1.15"
          />
          <line x1="-50" y1="-28" x2="50" y2="28" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="0.8" />
          <line x1="50" y1="-28" x2="-50" y2="28" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="0.8" />
          <line x1="0" y1="-58" x2="0" y2="58" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="0.8" />
          <circle cx="0" cy="-58" r="2.5" fill="#ffffff" />
          <circle cx="50" cy="-28" r="2.5" fill="#ffffff" />
          <circle cx="50" cy="28" r="2.5" fill="#ffffff" />
          <circle cx="0" cy="58" r="2.5" fill="#ffffff" />
          <circle cx="-50" cy="28" r="2.5" fill="#ffffff" />
          <circle cx="-50" cy="-28" r="2.5" fill="#ffffff" />
        </g>

        <text
          x="160"
          y="48"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="DM Sans, sans-serif"
          fontSize="22"
          fontWeight="500"
          letterSpacing="-0.025em"
        >
          The next generation
        </text>
        <text
          x="160"
          y="286"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="DM Sans, sans-serif"
          fontSize="22"
          fontWeight="500"
          letterSpacing="-0.025em"
        >
          of spatial simulation
        </text>
      </svg>
    </div>
  );
}

function LuminousGradientPlate({
  preset,
  ariaLabel,
}: {
  preset: ShowcaseGradientPreset;
  ariaLabel: string;
}) {
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={cn(
        'relative h-full w-full overflow-hidden',
        GRADIENT_BG_CLASS[preset]
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(155deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0)_46%,rgba(255,255,255,0.16)_76%,rgba(255,255,255,0)_100%)] opacity-35"
      />
    </div>
  );
}

interface EditorialCoverVisualProps {
  visual: ShowcaseVisual;
  sizes: string;
  priority?: boolean;
  className?: string;
}

export function EditorialCoverVisual({
  visual,
  sizes,
  priority = false,
  className,
}: EditorialCoverVisualProps) {
  return (
    <div className={cn('relative overflow-hidden bg-[#F5F5F7]', className)}>
      <div className="relative h-full w-full transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
        {visual.kind === 'image' ? (
          <Image
            src={IMAGE_REGISTRY[visual.imageKey]}
            alt={visual.alt}
            fill
            sizes={sizes}
            priority={priority}
            referrerPolicy="no-referrer"
            className={cn(
              'object-cover',
              visual.objectPosition
                ? OBJECT_POSITION_CLASS[visual.objectPosition]
                : undefined
            )}
          />
        ) : visual.kind === 'svg' ? (
          <ProceduralSvgPlate
            preset={visual.preset}
            ariaLabel={visual.ariaLabel}
          />
        ) : (
          <LuminousGradientPlate
            preset={visual.preset}
            ariaLabel={visual.ariaLabel}
          />
        )}
      </div>

      {visual.kind === 'image' && visual.overlay ? (
        <ImageEditorialOverlay overlay={visual.overlay} />
      ) : null}
    </div>
  );
}
