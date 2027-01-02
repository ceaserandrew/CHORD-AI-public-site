'use client';

import Link from 'next/link';
import { isRouteInPlanning, resolveSectionSubNav } from '@/lib/navigation';

export function DevelopersSubHeader() {
  const currentHref = '/developers/open-source';
  const subNav = resolveSectionSubNav('developers', currentHref);

  return (
    <div
      data-testid="developers-sub-header"
      className="border-b border-[#E5E7EB] bg-white"
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/developers/open-source"
          className="shrink-0 py-3.5 font-sans text-[13px] font-medium whitespace-nowrap text-[#111315]"
        >
          CHORD AI Developers
        </Link>

        <nav
          aria-label="Developers section navigation"
          className="flex items-center gap-4 overflow-x-auto [scrollbar-width:none] sm:gap-5 [&::-webkit-scrollbar]:hidden"
        >
          {subNav.map((item) => {
            const isPlanned = isRouteInPlanning(item.href);

            if (isPlanned) {
              return (
                <span
                  key={item.id}
                  aria-disabled="true"
                  title={`${item.label} — In Planning`}
                  className="inline-flex shrink-0 cursor-default items-baseline gap-1 py-3.5 font-sans text-[13px] whitespace-nowrap text-[#8E939A] select-none"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] text-[#9AA0A6]">
                    · Planned
                  </span>
                </span>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={item.isActive ? 'page' : undefined}
                className={`relative order-first shrink-0 py-3.5 font-sans text-[13px] whitespace-nowrap transition-colors duration-150 sm:order-none ${
                  item.isActive
                    ? 'font-medium text-[#111315]'
                    : 'text-[#5F6368] hover:text-[#111315]'
                }`}
              >
                {item.label}
                {item.isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#111315]"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
