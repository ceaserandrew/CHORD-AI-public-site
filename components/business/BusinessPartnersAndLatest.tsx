import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import {
  ENTERPRISE_PARTNERS,
  LATEST_FEATURED_UPDATE,
  LATEST_SECONDARY_UPDATES,
} from '@/lib/businessData';
import { cn } from '@/lib/utils';

import cosmicSuiteImg from '../../src/assets/images/biz_latest_chord_suite_1798448684113.jpg';

export function BusinessPartnersAndLatest() {
  return (
    <section
      aria-label="Enterprise partners and latest releases"
      className="bg-white py-12 text-[#0A0A0A] sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Monochrome Partner Wordmark Strip */}
        <div
          aria-label="Featured enterprise organizations"
          className="grid grid-cols-2 items-center gap-x-8 gap-y-6 pb-16 sm:grid-cols-3 lg:grid-cols-6 lg:pb-24"
        >
          {ENTERPRISE_PARTNERS.map((partner) => (
            <div
              key={partner.id}
              className="flex flex-col items-center justify-center text-center text-[#171717]/85"
            >
              <span
                className={cn(
                  'select-none leading-none',
                  partner.wordmarkStyle === 'bold' &&
                    'font-sans text-[19px] font-bold tracking-[-0.04em]',
                  partner.wordmarkStyle === 'serif' &&
                    'font-serif text-[16px] font-normal tracking-[0.16em]',
                  partner.wordmarkStyle === 'tracked' &&
                    'font-sans text-[15px] font-semibold tracking-[0.2em]',
                  partner.wordmarkStyle === 'stacked' &&
                    'font-sans text-[15px] font-semibold tracking-[-0.02em]'
                )}
              >
                {partner.name}
              </span>
              {partner.subtitle && (
                <span className="mt-1 font-sans text-[10px] tracking-[0.04em] text-[#737373]">
                  {partner.subtitle}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Latest for business Split Feature Card */}
        <div className="pt-4">
          <h2 className="text-center font-sans text-[clamp(1.75rem,3vw,2.35rem)] font-medium tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]">
            Latest for business
          </h2>

          <div
            data-testid="business-latest-bento"
            className="mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white lg:grid-cols-12"
          >
            {/* Left Featured Release (62% width -> 8 cols) */}
            <Link
              href={LATEST_FEATURED_UPDATE.href}
              className="group grid grid-cols-1 gap-6 p-6 transition-colors duration-150 hover:bg-[#FAFAFA] sm:grid-cols-12 sm:items-center sm:p-7 lg:col-span-8 lg:border-r lg:border-[#E5E5E5]"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#070B14] sm:col-span-5">
                <Image
                  src={cosmicSuiteImg}
                  alt="CHORD Enterprise Suite deep-space optical horizon release artwork"
                  fill
                  sizes="(min-width: 1024px) 280px, 100vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/35"
                />
                <div className="absolute inset-x-4 top-4 text-center">
                  <span className="font-mono text-[11px] tracking-[0.06em] text-white/85">
                    CHORD SUITE
                  </span>
                </div>
                <div className="absolute inset-x-4 bottom-4 text-center">
                  <span className="font-sans text-2xl font-medium tracking-[-0.03em] text-white">
                    Enterprise
                  </span>
                </div>
              </div>

              <div className="flex h-full flex-col justify-between py-1 sm:col-span-7">
                <div>
                  <p className="font-sans text-xs font-medium text-[#737373]">
                    {LATEST_FEATURED_UPDATE.kicker}
                  </p>
                  <h3 className="mt-3 font-sans text-[1.5rem] font-medium leading-[1.2] tracking-[-0.025em] text-[#0A0A0A] sm:text-[1.7rem]">
                    {LATEST_FEATURED_UPDATE.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-[1.6] text-[#525252]">
                    {LATEST_FEATURED_UPDATE.summary}
                  </p>
                </div>

                <span className="mt-8 inline-flex items-center gap-1 font-sans text-sm font-medium text-[#0A0A0A] whitespace-nowrap">
                  <span>{LATEST_FEATURED_UPDATE.ctaLabel}</span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>

            {/* Right Stacked Editorial Updates (4 cols) */}
            <div className="flex flex-col divide-y divide-[#EAEAEA] border-t border-[#E5E5E5] lg:col-span-4 lg:border-t-0">
              {LATEST_SECONDARY_UPDATES.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group flex flex-1 flex-col justify-center p-6 transition-colors duration-150 hover:bg-[#FAFAFA] sm:p-7"
                >
                  <p className="font-sans text-xs font-medium text-[#737373]">
                    {item.kicker}
                  </p>
                  <h3 className="mt-2 font-sans text-[1.0625rem] font-medium leading-snug tracking-[-0.015em] text-[#0A0A0A] group-hover:text-[#1FA3FF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-sans text-[13.5px] leading-[1.55] text-[#525252]">
                    {item.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
