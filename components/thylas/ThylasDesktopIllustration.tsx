import type { ThylasDesktopOsGroup } from '@/lib/thylasDownloadData';
import { cn } from '@/lib/utils';

interface ThylasDesktopIllustrationProps {
  highlightedOs?: ThylasDesktopOsGroup | null;
}

/**
 * Crisp dark-mode vector illustration of Thylas Desktop on a laptop paired with
 * emerging local project folders, echoing a minimalist hardware wireframe aesthetic.
 */
export function ThylasDesktopIllustration({
  highlightedOs = null,
}: ThylasDesktopIllustrationProps) {
  const isHighlighted = highlightedOs !== null;

  return (
    <div
      data-testid="thylas-desktop-illustration"
      className="relative mx-auto w-full max-w-[560px] select-none"
    >
      <svg
        viewBox="0 0 580 390"
        fill="none"
        role="img"
        aria-label="Illustration of Thylas Desktop running on a laptop with local project folders connected directly to the workspace"
        className="h-auto w-full"
      >
        <defs>
          <linearGradient id="thylas-screen-glow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#17191E" />
            <stop offset="100%" stopColor="#0B0C0E" />
          </linearGradient>
          <linearGradient id="thylas-folder-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#191B21" />
            <stop offset="100%" stopColor="#0E1014" />
          </linearGradient>
        </defs>

        {/* Subtle ambient hairline halo behind laptop */}
        <ellipse
          cx="322"
          cy="190"
          rx="220"
          ry="130"
          fill="#FFFFFF"
          fillOpacity={isHighlighted ? '0.035' : '0.02'}
          className="transition-opacity duration-200"
        />

        {/* Laptop Outer Display Chassis */}
        <rect
          x="88"
          y="26"
          width="436"
          height="284"
          rx="16"
          fill="#0B0C0F"
          stroke={isHighlighted ? '#7E8696' : '#4C525F'}
          strokeWidth="1.4"
          className="transition-colors duration-200"
        />

        {/* Inner Display Bezel */}
        <rect
          x="100"
          y="38"
          width="412"
          height="260"
          rx="9"
          fill="url(#thylas-screen-glow)"
          stroke="#272A32"
          strokeWidth="1"
        />

        {/* Top Window Chrome Bar */}
        <line x1="100" y1="62" x2="512" y2="62" stroke="#22252C" strokeWidth="1" />
        <circle cx="116" cy="50" r="2.6" fill="#525866" />
        <circle cx="127" cy="50" r="2.6" fill="#525866" />
        <circle cx="138" cy="50" r="2.6" fill="#525866" />

        {/* Left Workspace Sidebar */}
        <line x1="184" y1="62" x2="184" y2="298" stroke="#22252C" strokeWidth="1" />
        <rect x="112" y="75" width="9" height="9" rx="2" stroke="#7E8696" strokeWidth="1.1" />
        <text
          x="127"
          y="83"
          fill="#D4D4D8"
          fontSize="10"
          fontWeight="500"
          fontFamily="var(--font-sans)"
        >
          Thylas
        </text>

        {/* Sidebar New Task Row */}
        <rect
          x="112"
          y="96"
          width="60"
          height="16"
          rx="4"
          fill="#181A20"
          stroke="#2E323C"
          strokeWidth="0.9"
        />
        <line x1="118" y1="104" x2="124" y2="104" stroke="#A1A1AA" strokeWidth="1.1" />
        <line x1="121" y1="101" x2="121" y2="107" stroke="#A1A1AA" strokeWidth="1.1" />
        <line x1="130" y1="104" x2="162" y2="104" stroke="#71717A" strokeWidth="1.4" strokeLinecap="round" />

        {/* Sidebar Workspace Tree Items */}
        {[128, 144, 160, 184, 200].map((y, idx) => (
          <g key={y}>
            <rect
              x="112"
              y={y - 4}
              width="7"
              height="7"
              rx="1.5"
              stroke={idx === 0 ? '#A1A1AA' : '#4B505C'}
              strokeWidth="0.9"
            />
            <line
              x1="125"
              y1={y}
              x2={idx % 2 === 0 ? 168 : 156}
              y2={y}
              stroke={idx === 0 ? '#A1A1AA' : '#3A3E48'}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        ))}

        {/* Center Workspace Dialogue & Evidence Stream */}
        <line x1="364" y1="62" x2="364" y2="298" stroke="#22252C" strokeWidth="1" />

        {/* Top Structured Prompt Card */}
        <line x1="202" y1="84" x2="262" y2="84" stroke="#D4D4D8" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="202" y1="96" x2="314" y2="96" stroke="#3F444E" strokeWidth="1.5" strokeLinecap="round" />

        {/* Assistant Structured Synthesis Card */}
        <rect
          x="236"
          y="112"
          width="112"
          height="24"
          rx="6"
          fill="#1B1D23"
          stroke="#323743"
          strokeWidth="1"
        />
        <line x1="248" y1="124" x2="330" y2="124" stroke="#8E96A4" strokeWidth="1.6" strokeLinecap="round" />

        {/* Verified Local Tool Execution Steps */}
        <circle cx="206" cy="156" r="6" fill="#20242C" stroke="#7E8696" strokeWidth="1" />
        <path d="M203.5 156L205.3 157.8L208.8 154.2" stroke="#F5F5F4" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="220" y1="156" x2="310" y2="156" stroke="#A1A1AA" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="220" y1="168" x2="338" y2="168" stroke="#3A3E48" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="220" y1="179" x2="294" y2="179" stroke="#3A3E48" strokeWidth="1.5" strokeLinecap="round" />

        {/* Local Artifact Verification Pill Row */}
        <rect
          x="202"
          y="196"
          width="146"
          height="32"
          rx="7"
          fill="#13151A"
          stroke="#2E323D"
          strokeWidth="1"
        />
        <rect x="213" y="206" width="10" height="12" rx="1.5" stroke="#8E96A4" strokeWidth="1" />
        <line x1="231" y1="210" x2="296" y2="210" stroke="#A1A1AA" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="231" y1="218" x2="268" y2="218" stroke="#4B505C" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M331 212L333.3 214.2L337.5 209.5" stroke="#D4D4D8" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />

        {/* Bottom Workspace Composer Bar */}
        <rect
          x="202"
          y="254"
          width="146"
          height="30"
          rx="8"
          fill="#121418"
          stroke="#323743"
          strokeWidth="1"
        />
        <line x1="214" y1="269" x2="222" y2="269" stroke="#71717A" strokeWidth="1.2" />
        <line x1="218" y1="265" x2="218" y2="273" stroke="#71717A" strokeWidth="1.2" />
        <line x1="232" y1="269" x2="288" y2="269" stroke="#3F444E" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="333" cy="269" r="8" fill="#E4E4E7" />
        <path d="M333 272.5V265.5M333 265.5L330 268.5M333 265.5L336 268.5" stroke="#09090B" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

        {/* Right Research & Evidence Canvas Pane */}
        <line x1="380" y1="82" x2="444" y2="82" stroke="#A1A1AA" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="488" y1="82" x2="496" y2="82" stroke="#71717A" strokeWidth="1.2" />
        <line x1="492" y1="78" x2="492" y2="86" stroke="#71717A" strokeWidth="1.2" />

        <line x1="380" y1="106" x2="488" y2="106" stroke="#323743" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="380" y1="118" x2="466" y2="118" stroke="#323743" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="380" y1="130" x2="478" y2="130" stroke="#282C36" strokeWidth="1.5" strokeLinecap="round" />

        {/* Analytical Plot Box Inside Right Pane */}
        <rect
          x="380"
          y="148"
          width="116"
          height="108"
          rx="8"
          fill="#101216"
          stroke="#282C36"
          strokeWidth="1"
        />
        {[172, 196, 220, 240].map((gy) => (
          <line
            key={gy}
            x1="392"
            y1={gy}
            x2="484"
            y2={gy}
            stroke="#1F232B"
            strokeWidth="1"
          />
        ))}
        <path
          d="M396 234 L418 220 L438 223 L458 198 L480 176"
          stroke="#D4D4D8"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[
          [396, 234],
          [418, 220],
          [438, 223],
          [458, 198],
          [480, 176],
        ].map(([cx, cy]) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="2.4"
            fill="#0B0C0F"
            stroke="#F5F5F4"
            strokeWidth="1.3"
          />
        ))}

        {/* Laptop Keyboard Deck / Base */}
        <path
          d="M66 310 H546 C550 310 553 313 552 317 L546 328 C544 332 540 334 535 334 H77 C72 334 68 332 66 328 L60 317 C59 313 62 310 66 310 Z"
          fill="#121419"
          stroke={isHighlighted ? '#7E8696' : '#4C525F'}
          strokeWidth="1.3"
          className="transition-colors duration-200"
        />
        <line x1="274" y1="318" x2="338" y2="318" stroke="#3F444E" strokeWidth="2" strokeLinecap="round" />

        {/* Emerging Foreground Local Folders Cluster (Bottom-Left) */}
        <g
          className={cn(
            'transition-transform duration-200 ease-out',
            isHighlighted ? '-translate-y-1' : 'translate-y-0'
          )}
        >
          {/* Back Folder */}
          <g transform="translate(24, 244) rotate(-8)">
            <path
              d="M8 14 H48 L58 24 H136 C141 24 145 28 145 33 V104 C145 109 141 113 136 113 H8 C3 113 0 109 0 104 V22 C0 17 3 14 8 14 Z"
              fill="url(#thylas-folder-fill)"
              stroke="#5C6372"
              strokeWidth="1.3"
            />
            <line x1="16" y1="36" x2="128" y2="36" stroke="#2D313B" strokeWidth="1.1" />
          </g>

          {/* Mid Document Sheet Peeking Out */}
          <g transform="translate(46, 224) rotate(-4)">
            <rect
              x="0"
              y="0"
              width="110"
              height="92"
              rx="6"
              fill="#15171D"
              stroke="#4B5260"
              strokeWidth="1.1"
            />
            <line x1="16" y1="22" x2="72" y2="22" stroke="#6E7585" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="16" y1="36" x2="90" y2="36" stroke="#3B404C" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="16" y1="48" x2="80" y2="48" stroke="#3B404C" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          {/* Front Primary Local Folder */}
          <g transform="translate(40, 258) rotate(-5)">
            <path
              d="M8 14 H52 L62 24 H142 C147 24 151 28 151 33 V96 C151 101 147 105 142 105 H8 C3 105 0 101 0 96 V22 C0 17 3 14 8 14 Z"
              fill="#12141A"
              stroke="#7A8394"
              strokeWidth="1.4"
            />
            <line x1="20" y1="48" x2="84" y2="48" stroke="#4D5362" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="20" y1="62" x2="64" y2="62" stroke="#323743" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </div>
  );
}
