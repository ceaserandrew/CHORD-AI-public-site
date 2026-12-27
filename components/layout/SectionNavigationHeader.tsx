import Link from 'next/link';
import {
  getTopbarSectionById,
  resolveBreadcrumbs,
  resolveSectionSubNav,
  type TopbarSectionId,
} from '@/lib/navigation';
import { cn } from '@/lib/utils';
import { PageContainer } from './PageContainer';

interface SectionNavigationHeaderProps {
  sectionId: TopbarSectionId;
  currentHref: string;
}

/**
 * Archival editorial hierarchy bar for top-level section hubs and nested sub-routes:
 *  - Minimal unboxed breadcrumb trail with '/' typographic separators
 *  - Horizontal single-line sibling section sub-navigation rail with hairline divider
 */
export function SectionNavigationHeader({
  sectionId,
  currentHref,
}: SectionNavigationHeaderProps) {
  const section = getTopbarSectionById(sectionId);
  const breadcrumbs = resolveBreadcrumbs(currentHref);
  const subNavItems = resolveSectionSubNav(sectionId, currentHref);

  return (
    <div className="border-b border-border-hairline bg-canvas">
      <PageContainer className="pt-6">
        <nav
          aria-label="Breadcrumb"
          data-testid="route-breadcrumb"
          className="flex flex-wrap items-center gap-y-1 text-xs text-ink-muted"
        >
          <ol className="flex flex-wrap items-center gap-2">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.href} className="inline-flex items-center gap-2">
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="select-none text-border-strong"
                  >
                    /
                  </span>
                )}
                {crumb.isCurrent ? (
                  <span
                    aria-current="page"
                    className="font-medium text-ink"
                  >
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="transition-colors duration-150 hover:text-ink"
                  >
                    {crumb.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <nav
          aria-label={`${section.label} section navigation`}
          data-testid="section-subnav"
          className="-mb-px mt-3 flex items-center gap-6 overflow-x-auto sm:gap-7"
        >
          {subNavItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              aria-current={item.isActive ? 'page' : undefined}
              className={cn(
                'relative inline-flex min-h-[44px] shrink-0 items-center text-sm whitespace-nowrap transition-colors duration-150',
                item.isActive
                  ? 'font-medium text-ink'
                  : 'text-ink-secondary hover:text-ink'
              )}
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className={cn(
                  'absolute inset-x-0 bottom-0 h-[2px] bg-ink transition-opacity duration-150',
                  item.isActive ? 'opacity-100' : 'opacity-0'
                )}
              />
            </Link>
          ))}
        </nav>
      </PageContainer>
    </div>
  );
}
