'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import {
  EXPLORE_SEGMENTS,
  validateBusinessEmail,
  type ExploreSegmentCard,
} from '@/lib/businessData';

function SegmentArtwork({ segment }: { segment: ExploreSegmentCard }) {
  if (segment.id === 'enterprise') {
    return (
      <svg
        viewBox="0 0 280 280"
        aria-hidden="true"
        className="h-full w-full"
      >
        <rect width="280" height="280" fill={segment.frameBg} />
        <rect x="26" y="26" width="254" height="254" fill={segment.innerBg} />
        <defs>
          <pattern
            id="seg-ent-hatch"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="6"
              stroke={segment.accentHex}
              strokeWidth="1.2"
              strokeOpacity="0.6"
            />
          </pattern>
          <pattern
            id="seg-ent-dots"
            width="5"
            height="5"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1.5" cy="1.5" r="0.85" fill={segment.accentHex} fillOpacity="0.55" />
          </pattern>
        </defs>
        {/* Concentric radial enterprise governance rings */}
        <circle
          cx="265"
          cy="185"
          r="128"
          fill="url(#seg-ent-hatch)"
          stroke={segment.inkHex}
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        <circle
          cx="265"
          cy="185"
          r="98"
          fill="url(#seg-ent-dots)"
          stroke={segment.inkHex}
          strokeWidth="1"
          strokeOpacity="0.5"
        />
        <circle
          cx="265"
          cy="185"
          r="64"
          fill="#FFF7F2"
          fillOpacity="0.65"
          stroke={segment.inkHex}
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        {/* Clean architectural pointer callouts */}
        <line x1="72" y1="88" x2="225" y2="88" stroke={segment.inkHex} strokeWidth="0.9" strokeOpacity="0.65" />
        <rect x="116" y="74" width="60" height="9" rx="4.5" fill={segment.innerBg} stroke={segment.inkHex} strokeWidth="0.9" strokeOpacity="0.65" />
        <line x1="56" y1="148" x2="178" y2="148" stroke={segment.inkHex} strokeWidth="0.9" strokeOpacity="0.65" />
        <rect x="56" y="134" width="56" height="9" rx="4.5" fill={segment.innerBg} stroke={segment.inkHex} strokeWidth="0.9" strokeOpacity="0.65" />
        <line x1="56" y1="226" x2="174" y2="226" stroke={segment.inkHex} strokeWidth="0.9" strokeOpacity="0.65" />
        <rect x="56" y="212" width="56" height="9" rx="4.5" fill={segment.innerBg} stroke={segment.inkHex} strokeWidth="0.9" strokeOpacity="0.65" />
      </svg>
    );
  }

  if (segment.id === 'mid-market') {
    return (
      <svg
        viewBox="0 0 280 280"
        aria-hidden="true"
        className="h-full w-full"
      >
        <rect width="280" height="280" fill={segment.frameBg} />
        <rect x="26" y="26" width="254" height="254" fill={segment.innerBg} />
        <defs>
          <pattern
            id="seg-mid-dots"
            width="5"
            height="5"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1.8" cy="1.8" r="1" fill="#FFFFFF" fillOpacity="0.55" />
          </pattern>
        </defs>
        {/* Layered growth wave */}
        <path
          d="M26 205 C88 205, 118 148, 162 152 C202 155, 228 192, 280 184 L280 280 L26 280 Z"
          fill={segment.frameBg}
          fillOpacity="0.45"
          stroke={segment.inkHex}
          strokeWidth="0.9"
          strokeOpacity="0.5"
        />
        <path
          d="M26 226 C92 224, 128 184, 174 188 C218 192, 240 218, 280 212 L280 280 L26 280 Z"
          fill="#49B9FF"
          fillOpacity="0.72"
        />
        <path
          d="M26 226 C92 224, 128 184, 174 188 C218 192, 240 218, 280 212 L280 280 L26 280 Z"
          fill="url(#seg-mid-dots)"
        />
        {/* Vertical milestone annotation */}
        <line
          x1="152"
          y1="82"
          x2="152"
          y2="206"
          stroke={segment.inkHex}
          strokeWidth="0.9"
          strokeOpacity="0.75"
        />
        <circle
          cx="152"
          cy="206"
          r="3.2"
          fill={segment.innerBg}
          stroke={segment.inkHex}
          strokeWidth="1.2"
        />
        <text
          x="160"
          y="94"
          fill={segment.inkHex}
          fontSize="9"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontWeight="500"
        >
          JUL 2026
        </text>
        <text
          x="160"
          y="106"
          fill={segment.inkHex}
          fontSize="9"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        >
          100%
        </text>
      </svg>
    );
  }

  if (segment.id === 'startups') {
    return (
      <svg
        viewBox="0 0 280 280"
        aria-hidden="true"
        className="h-full w-full"
      >
        <rect width="280" height="280" fill={segment.frameBg} />
        <rect x="26" y="26" width="254" height="254" fill={segment.innerBg} />
        {/* Modular workspace wireframe schematic */}
        <line
          x1="84"
          y1="26"
          x2="84"
          y2="280"
          stroke={segment.accentHex}
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        <rect x="44" y="46" width="22" height="22" rx="3" fill={segment.accentHex} fillOpacity="0.75" />
        <rect x="44" y="84" width="22" height="22" rx="3" fill={segment.accentHex} fillOpacity="0.28" />
        <rect x="44" y="122" width="22" height="22" rx="3" fill={segment.accentHex} fillOpacity="0.22" />
        <rect x="44" y="160" width="22" height="22" rx="3" fill={segment.accentHex} fillOpacity="0.16" />

        <rect
          x="104"
          y="58"
          width="160"
          height="42"
          rx="21"
          fill={segment.innerBg}
          stroke={segment.inkHex}
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />
        <rect
          x="104"
          y="134"
          width="156"
          height="122"
          rx="16"
          fill={segment.frameBg}
          fillOpacity="0.45"
          stroke={segment.inkHex}
          strokeWidth="0.9"
          strokeOpacity="0.5"
        />
        <rect
          x="116"
          y="146"
          width="132"
          height="98"
          rx="10"
          fill={segment.accentHex}
          fillOpacity="0.26"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 280"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect width="280" height="280" fill={segment.frameBg} />
      <rect x="26" y="26" width="254" height="254" fill={segment.innerBg} />
      {/* Structured API trace timeline rows */}
      {[
        { y: 58, b1x: 78, b1w: 58, b2x: 146, b2w: 112 },
        { y: 84, b1x: 78, b1w: 162, b2x: 0, b2w: 0 },
        { y: 110, b1x: 78, b1w: 58, b2x: 146, b2w: 100 },
        { y: 136, b1x: 108, b1w: 56, b2x: 174, b2w: 84 },
        { y: 162, b1x: 108, b1w: 146, b2x: 0, b2w: 0 },
        { y: 188, b1x: 108, b1w: 56, b2x: 174, b2w: 84 },
        { y: 214, b1x: 78, b1w: 58, b2x: 146, b2w: 104 },
        { y: 240, b1x: 78, b1w: 168, b2x: 0, b2w: 0 },
      ].map((row, idx) => (
        <g key={row.y}>
          <circle
            cx="54"
            cy={row.y + 5}
            r="4"
            fill="none"
            stroke={segment.inkHex}
            strokeWidth="0.9"
            strokeOpacity="0.65"
          />
          <rect
            x={row.b1x}
            y={row.y}
            width={row.b1w}
            height="10"
            rx="2"
            fill={idx % 2 === 0 ? '#F3B4EA' : '#E77ED8'}
            stroke={segment.inkHex}
            strokeWidth="0.8"
            strokeOpacity="0.55"
          />
          {row.b2w > 0 && (
            <rect
              x={row.b2x}
              y={row.y}
              width={row.b2w}
              height="10"
              rx="2"
              fill="#E573D4"
              stroke={segment.inkHex}
              strokeWidth="0.8"
              strokeOpacity="0.55"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

export function BusinessExploreAndCta() {
  const [email, setEmail] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [subscribedEmail, setSubscribedEmail] = useState<string>('');

  const handleSubscribe = (event: FormEvent) => {
    event.preventDefault();
    const result = validateBusinessEmail(email);
    if (!result.valid) {
      setStatus('error');
      setErrorMessage(result.error ?? 'Please enter a valid work email.');
      return;
    }
    setStatus('subscribed');
    setSubscribedEmail(result.normalized);
    setErrorMessage('');
    setEmail('');
  };

  return (
    <div className="bg-white text-[#0A0A0A]">
      {/* Explore More — 4-Column Flat Editorial Segment Cards */}
      <section
        aria-label="Explore CHORD AI by organization size"
        data-testid="business-explore-more"
        className="py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <h2 className="font-sans text-[1.45rem] font-medium tracking-[-0.025em] text-[#0A0A0A] sm:text-[1.65rem]">
            Explore more
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORE_SEGMENTS.map((segment) => (
              <Link
                key={segment.id}
                href={segment.href}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1FA3FF]"
              >
                <div className="aspect-square w-full overflow-hidden rounded-2xl transition-transform duration-200 ease-out group-hover:-translate-y-1">
                  <SegmentArtwork segment={segment} />
                </div>
                <h3 className="mt-4 font-sans text-[1.05rem] font-medium tracking-[-0.015em] text-[#0A0A0A] transition-colors group-hover:text-[#1FA3FF]">
                  {segment.title}
                </h3>
                <p className="mt-1 font-sans text-[13px] leading-snug text-[#737373]">
                  {segment.caption}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Rounded Soft-Gray Conversion Banner */}
      <section
        aria-label="Get started with CHORD AI for Business"
        className="py-10 sm:py-16"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="rounded-3xl bg-[#F5F5F5] px-6 py-20 text-center sm:px-12 sm:py-24">
            <h2 className="mx-auto max-w-2xl font-sans text-[clamp(1.75rem,3.4vw,2.65rem)] font-medium leading-[1.16] tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]">
              Want to see how CHORD AI supports your business?
            </h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/developers/quickstart"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#0A0A0A] px-6 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#262626]"
              >
                <span>Start building</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/enterprise/contact"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#E5E5E5]/80 px-6 py-2.5 font-sans text-sm font-medium text-[#0A0A0A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DCDCDC]"
              >
                Contact sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Validated Business Newsletter Strip */}
      <section
        aria-label="CHORD for Business newsletter signup"
        data-testid="business-newsletter-section"
        className="border-t border-[#F0F0F0] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-sans text-[1.35rem] font-medium tracking-[-0.02em] text-[#0A0A0A]">
                Get the latest on CHORD for Business
              </h2>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#525252]">
                Product releases, deployment guides, architecture briefs, and
                enterprise research updates.
              </p>
            </div>

            <div className="lg:col-span-7">
              {status === 'subscribed' ? (
                <div
                  data-testid="newsletter-confirmation"
                  role="status"
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-5 py-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0A0A0A]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-sans text-sm font-medium text-[#0A0A0A]">
                        You’re subscribed to CHORD for Business
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[#525252]">
                        {subscribedEmail}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="cursor-pointer font-sans text-xs font-medium text-[#525252] underline underline-offset-4 hover:text-[#0A0A0A]"
                  >
                    Use another email
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="flex-1">
                      <label htmlFor="business-newsletter-email" className="sr-only">
                        Work email address
                      </label>
                      <input
                        id="business-newsletter-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (status === 'error') {
                            setStatus('idle');
                            setErrorMessage('');
                          }
                        }}
                        placeholder="Work email address"
                        aria-invalid={status === 'error'}
                        aria-describedby={
                          status === 'error'
                            ? 'newsletter-error-msg'
                            : undefined
                        }
                        className="h-11 w-full rounded-lg border border-[#D4D4D4] bg-white px-3.5 font-sans text-sm text-[#0A0A0A] placeholder:text-[#8C8C8C] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex h-11 cursor-pointer items-center justify-center gap-1 rounded-lg px-4 font-sans text-sm font-medium text-[#0A0A0A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F5F5F5]"
                    >
                      <span>Subscribe</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {status === 'error' && (
                    <p
                      id="newsletter-error-msg"
                      role="alert"
                      data-testid="newsletter-error"
                      className="mt-2 font-sans text-xs text-[#DC2626]"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <p className="mt-3 font-sans text-xs leading-relaxed text-[#737373]">
                    By subscribing, you agree to receive CHORD AI business
                    updates. You can unsubscribe at any time. Read our{' '}
                    <Link
                      href="/research/safety"
                      className="underline underline-offset-2 hover:text-[#0A0A0A]"
                    >
                      Governance &amp; Privacy Policy
                    </Link>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
