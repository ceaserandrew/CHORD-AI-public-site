'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { isExactRouteActive, isRouteActive } from '@/lib/navigation';

const RESEARCH_NAV_ITEMS = [
  { label: 'Overview', href: '/research', exact: true },
  { label: 'Research Areas', href: '/research/areas', exact: false },
  { label: 'Technical Reports', href: '/research/reports', exact: false },
  { label: 'Safety & Reliability', href: '/research/safety', exact: false },
] as const;

export function ResearchSubHeader() {
  const pathname = usePathname() || '/research';

  return (
    <div className="border-b border-[#E5E7EB] bg-white">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/research"
          className="shrink-0 py-3.5 font-sans text-[13px] font-medium whitespace-nowrap text-[#111315]"
        >
          CHORD AI Research
        </Link>

        <nav
          aria-label="Research section navigation"
          className="flex items-center gap-5 overflow-x-auto [scrollbar-width:none] sm:gap-7 [&::-webkit-scrollbar]:hidden"
        >
          {RESEARCH_NAV_ITEMS.map((item) => {
            const active = item.exact
              ? isExactRouteActive(pathname, item.href)
              : isRouteActive(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative shrink-0 py-3.5 font-sans text-[13px] whitespace-nowrap transition-colors duration-150 ${
                  active
                    ? 'font-medium text-[#111315]'
                    : 'text-[#5F6368] hover:text-[#111315]'
                }`}
              >
                {item.label}
                {active && (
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
