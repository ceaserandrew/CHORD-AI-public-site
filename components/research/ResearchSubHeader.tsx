import Link from 'next/link';
import {
  isRouteInPlanning,
  resolveBreadcrumbs,
  resolveSectionSubNav,
} from '@/lib/navigation';
import { PageContainer } from '@/components/layout/PageContainer';

export function ResearchSubHeader() {
  const breadcrumbs = resolveBreadcrumbs('/research');
  const subNav = resolveSectionSubNav('research', '/research');

  return (
    <div
      data-testid="research-sub-header"
      className="border-b border-[#E6E5E0] bg-[#FAF9F6]"
    >
      <PageContainer className="py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Editorial Breadcrumb */}
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 font-sans text-xs text-[#6E6E73]">
              {breadcrumbs.map((crumb, idx) => (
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
                  ) : (
                    <Link
                      href={crumb.href}
                      className="transition-colors duration-150 hover:text-[#0D0D0D]"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* Sibling Sub-Navigation Rail: Research Overview active, unbuilt siblings muted In Planning */}
          <nav
            aria-label="Research section pages"
            className="overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <ul className="flex items-center gap-5 sm:gap-6">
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
                  <li key={item.id} className="shrink-0">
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
