import Link from 'next/link';
import {
  isRouteInPlanning,
  resolveBreadcrumbs,
  resolveSectionSubNav,
} from '@/lib/navigation';
import { PageContainer } from '@/components/layout/PageContainer';

export function DevelopersSubHeader() {
  const currentHref = '/developers/open-source';
  const breadcrumbs = resolveBreadcrumbs(currentHref);
  const subNav = resolveSectionSubNav('developers', currentHref);

  return (
    <div
      data-testid="developers-sub-header"
      className="border-b border-[#E6E5E0] bg-[#FAF9F6]"
    >
      <PageContainer className="py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Editorial Breadcrumb — muted non-link for unbuilt /developers parent */}
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 font-sans text-xs text-[#6E6E73]">
              {breadcrumbs.map((crumb, idx) => {
                const isPlanned = isRouteInPlanning(crumb.href);
                return (
                  <li key={crumb.href} className="flex items-center gap-2">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#C7C4BC]">
                        /
                      </span>
                    )}
                    {crumb.isCurrent ? (
                      <span className="font-medium text-[#0D0D0D]">
                        {crumb.label}
                      </span>
                    ) : isPlanned ? (
                      <span className="cursor-default select-none text-[#8C8C94]">
                        {crumb.label}
                      </span>
                    ) : (
                      <Link
                        href={crumb.href}
                        className="transition-colors duration-150 hover:text-[#0D0D0D]"
                      >
                        {crumb.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Sibling Sub-Navigation Rail: GitHub active, unbuilt siblings muted In Planning */}
          <nav
            aria-label="Developers section pages"
            className="overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <ul className="flex items-center gap-4 sm:gap-6">
              {subNav.map((item) => {
                const isPlanned = isRouteInPlanning(item.href);

                if (isPlanned) {
                  return (
                    <li
                      key={item.id}
                      className="flex shrink-0 cursor-default select-none items-baseline gap-1.5 whitespace-nowrap font-sans text-xs text-[#9A9AA2]"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] text-[#B0B0B8]">
                        In Planning
                      </span>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.id}
                    className="order-first shrink-0 sm:order-none"
                  >
                    <Link
                      href={item.href}
                      aria-current={item.isActive ? 'page' : undefined}
                      className={
                        item.isActive
                          ? 'inline-block whitespace-nowrap border-b border-[#0D0D0D] pb-0.5 font-sans text-xs font-medium text-[#0D0D0D]'
                          : 'inline-block whitespace-nowrap pb-0.5 font-sans text-xs font-medium text-[#4A4A50] transition-colors duration-150 hover:text-[#0D0D0D]'
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </PageContainer>
    </div>
  );
}
