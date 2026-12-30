import Link from 'next/link';
import { isRouteInPlanning } from '@/lib/navigation';

const RESEARCH_SIBLING_ROUTES = [
  { label: 'Research Areas', href: '/research/areas' },
  { label: 'Technical Reports', href: '/research/reports' },
  { label: 'Safety & Alignment', href: '/research/safety' },
] as const;

export function ResearchSubHeader() {
  return (
    <div className="border-b border-[#EAECEF] bg-white">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
        <nav
          aria-label="Research section breadcrumb"
          className="flex shrink-0 items-center gap-2 text-[13px] whitespace-nowrap"
        >
          <span className="font-medium text-[#0A0A0A]">Research</span>
          <span aria-hidden="true" className="text-[#A1A1AA]">
            /
          </span>
          <span className="text-[#52525B]">Overview</span>
        </nav>

        <nav
          aria-label="Research sub-pages"
          className="hidden items-center gap-5 overflow-x-auto [scrollbar-width:none] md:flex [&::-webkit-scrollbar]:hidden"
        >
          {RESEARCH_SIBLING_ROUTES.map((item) => {
            const planned = isRouteInPlanning(item.href);

            if (planned) {
              return (
                <span
                  key={item.href}
                  className="inline-flex shrink-0 items-baseline gap-1.5 text-[13px] whitespace-nowrap text-[#71717A]"
                  aria-label={`${item.label} (In Planning)`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] tracking-[0.04em] text-[#A1A1AA]">
                    In Planning
                  </span>
                </span>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className="shrink-0 text-[13px] whitespace-nowrap text-[#52525B] transition-colors duration-150 hover:text-[#0A0A0A]"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
