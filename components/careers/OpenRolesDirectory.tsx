'use client';

import { useId, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  CAREER_LOCATION_OPTIONS,
  CAREER_ROLES,
  CAREER_TEAM_OPTIONS,
  INITIAL_ROLE_FILTERS,
  buildApplicationReference,
  countActiveFilters,
  filterCareerRoles,
  formatRoleDirectoryCountLabel,
  formatRoleLocationMeta,
  type CareerLocation,
  type CareerRole,
  type CareerTeam,
  type RoleFilterState,
} from '@/lib/careersData';
import { PageContainer } from '@/components/layout/PageContainer';
import {
  RoleDetailDrawer,
  type ActiveDrawerTarget,
  type SubmittedApplicationReceipt,
} from './RoleDetailDrawer';

export function OpenRolesDirectory() {
  const [filters, setFilters] = useState<RoleFilterState>(INITIAL_ROLE_FILTERS);
  const [activeTarget, setActiveTarget] = useState<ActiveDrawerTarget>(null);
  const [submissions, setSubmissions] = useState<
    Record<string, SubmittedApplicationReceipt>
  >({});

  const triggerElementRef = useRef<HTMLButtonElement | null>(null);
  const searchInputId = useId();
  const teamSelectId = useId();
  const locationSelectId = useId();

  const filteredRoles = useMemo(
    () => filterCareerRoles(CAREER_ROLES, filters),
    [filters]
  );

  const activeFilterCount = countActiveFilters(filters);
  const countLabel = formatRoleDirectoryCountLabel(
    filteredRoles.length,
    CAREER_ROLES.length,
    activeFilterCount
  );

  const handleOpenRole = (
    role: CareerRole,
    trigger: HTMLButtonElement | null
  ) => {
    triggerElementRef.current = trigger;
    setActiveTarget({ kind: 'role', role });
  };

  const handleOpenGeneral = (trigger: HTMLButtonElement | null) => {
    triggerElementRef.current = trigger;
    setActiveTarget({ kind: 'general' });
  };

  const handleCloseDrawer = () => {
    setActiveTarget(null);
    window.setTimeout(() => {
      triggerElementRef.current?.focus();
    }, 30);
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_ROLE_FILTERS);
  };

  const handleSubmitSuccess = (payload: {
    roleId: string;
    roleTitle: string;
    applicantName: string;
    applicantEmail: string;
  }): SubmittedApplicationReceipt => {
    const nextSequence = Object.keys(submissions).length + 1;
    const receipt: SubmittedApplicationReceipt = {
      roleId: payload.roleId,
      roleTitle: payload.roleTitle,
      applicantName: payload.applicantName,
      applicantEmail: payload.applicantEmail,
      referenceCode: buildApplicationReference(payload.roleId, nextSequence),
      submittedAt: new Date().toISOString(),
    };
    setSubmissions((prev) => ({
      ...prev,
      [payload.roleId]: receipt,
    }));
    return receipt;
  };

  const currentReceipt =
    activeTarget === null
      ? null
      : activeTarget.kind === 'general'
        ? submissions['general-interest'] ?? null
        : submissions[activeTarget.role.id] ?? null;

  const generalSubmitted = Boolean(submissions['general-interest']);

  return (
    <section
      id="open-roles"
      aria-labelledby="open-roles-heading"
      className="scroll-mt-20 border-t border-[#ECECEF] bg-white py-24 lg:py-32"
    >
      <PageContainer width="wide">
        <div className="mx-auto max-w-[960px]">
          {/* Centered OpenAI Careers Directory Heading */}
          <h2
            id="open-roles-heading"
            className="text-center font-serif text-[2.375rem] font-normal leading-[1.1] tracking-[-0.03em] text-[#0D0D0D] sm:text-[3.25rem]"
          >
            Careers at CHORD AI
          </h2>

          {/* Ultra-Minimal Borderless Single-Row Search & Filter Bar */}
          <div className="mt-14 flex flex-col gap-4 pb-6 sm:flex-row sm:items-center sm:justify-between">
            {/* Left: Bare magnifying glass + inline search input + live count */}
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <Search
                className="h-[17px] w-[17px] shrink-0 text-[#0D0D0D]"
                aria-hidden="true"
              />
              <label htmlFor={searchInputId} className="sr-only">
                Search open roles
              </label>
              <input
                id={searchInputId}
                type="search"
                value={filters.query}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, query: e.target.value }))
                }
                placeholder={`Search ${CAREER_ROLES.length} roles...`}
                className="min-w-0 flex-1 bg-transparent py-2 font-sans text-sm text-[#0D0D0D] placeholder:text-[#76767D] focus:outline-none"
              />
              {filters.query.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    setFilters((prev) => ({ ...prev, query: '' }))
                  }
                  aria-label="Clear search query"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#6E6E73] transition-colors hover:bg-[#F3F3F5] hover:text-[#0D0D0D]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <span
                data-testid="roles-count"
                className="hidden shrink-0 font-sans text-sm text-[#76767D] tabular-nums sm:inline"
              >
                {countLabel}
              </span>
            </div>

            {/* Right: Borderless Team & Location Dropdowns + Conditional Reset */}
            <div className="flex flex-wrap items-center gap-5 sm:shrink-0">
              <div className="relative inline-flex items-center">
                <label htmlFor={teamSelectId} className="sr-only">
                  Filter by team
                </label>
                <select
                  id={teamSelectId}
                  value={filters.team}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      team: e.target.value as 'All' | CareerTeam,
                    }))
                  }
                  className="min-h-[40px] cursor-pointer appearance-none bg-transparent pr-6 pl-1 font-sans text-sm font-medium text-[#0D0D0D] focus:outline-none"
                >
                  {CAREER_TEAM_OPTIONS.map((teamOption) => (
                    <option key={teamOption} value={teamOption}>
                      {teamOption === 'All' ? 'All teams' : teamOption}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-0.5 h-4 w-4 text-[#0D0D0D]"
                  aria-hidden="true"
                />
              </div>

              <div className="relative inline-flex items-center">
                <label htmlFor={locationSelectId} className="sr-only">
                  Filter by location
                </label>
                <select
                  id={locationSelectId}
                  value={filters.location}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      location: e.target.value as 'All' | CareerLocation,
                    }))
                  }
                  className="min-h-[40px] cursor-pointer appearance-none bg-transparent pr-6 pl-1 font-sans text-sm font-medium text-[#0D0D0D] focus:outline-none"
                >
                  {CAREER_LOCATION_OPTIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc === 'All' ? 'All locations' : loc}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-0.5 h-4 w-4 text-[#0D0D0D]"
                  aria-hidden="true"
                />
              </div>

              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-xs font-medium text-[#6E6E73] whitespace-nowrap transition-colors hover:text-[#0D0D0D]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset filters</span>
                </button>
              )}
            </div>
          </div>

          {/* Single-Line Ultra-Clean Hairline Job Directory */}
          {filteredRoles.length === 0 ? (
            <div
              data-testid="roles-empty-state"
              className="border-t border-b border-[#ECECEF] py-20 text-center"
            >
              <p className="font-serif text-2xl font-normal text-[#0D0D0D]">
                No roles match your current filters.
              </p>
              <p className="mx-auto mt-3 max-w-md font-sans text-sm leading-relaxed text-[#5C5C62]">
                Try broadening your keyword search, switching teams, or viewing
                all locations.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#262626]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Reset filters</span>
              </button>
            </div>
          ) : (
            <ul
              data-testid="roles-list"
              className="divide-y divide-[#ECECEF] border-t border-b border-[#ECECEF]"
            >
              {filteredRoles.map((role) => {
                const receipt = submissions[role.id];
                return (
                  <li key={role.id}>
                    <button
                      type="button"
                      onClick={(event) =>
                        handleOpenRole(role, event.currentTarget)
                      }
                      className="group -mx-3 flex w-[calc(100%+1.5rem)] flex-col gap-2 rounded-lg px-3 py-5 text-left transition-colors duration-150 hover:bg-[#FAFAFB] sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                    >
                      {/* Left: Title + inline quiet Team label */}
                      <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-sans text-[0.9375rem] font-medium text-[#0D0D0D]">
                          {role.title}
                        </span>
                        <span className="font-sans text-sm text-[#76767D]">
                          {role.team}
                        </span>
                      </div>

                      {/* Right: Location + Apply now ↗ (or Submitted state) */}
                      <div className="flex shrink-0 items-center justify-between gap-6 sm:justify-end">
                        <span className="font-sans text-sm text-[#76767D] whitespace-nowrap">
                          {formatRoleLocationMeta(role)}
                        </span>

                        {receipt ? (
                          <span className="inline-flex items-center gap-1 font-sans text-sm font-medium text-[#166534] whitespace-nowrap">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Submitted</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-sans text-sm font-medium text-[#0D0D0D] whitespace-nowrap">
                            <span>Apply now</span>
                            <ArrowUpRight
                              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Quiet General Interest & Placeholder Template Note */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="font-sans text-xs text-[#76767D]">
              Concise starter role templates structured for direct replacement.
            </p>

            <div className="flex items-center gap-3">
              {generalSubmitted && (
                <span className="inline-flex items-center gap-1 font-sans text-xs font-medium text-[#166534] whitespace-nowrap">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Note recorded</span>
                </span>
              )}
              <button
                type="button"
                onClick={(event) => handleOpenGeneral(event.currentTarget)}
                className="group inline-flex min-h-[40px] items-center gap-1.5 font-sans text-sm font-medium text-[#0D0D0D] whitespace-nowrap transition-opacity hover:opacity-70"
              >
                <span>Submit general interest</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </PageContainer>

      <RoleDetailDrawer
        target={activeTarget}
        existingReceipt={currentReceipt}
        onClose={handleCloseDrawer}
        onSubmitSuccess={handleSubmitSuccess}
      />
    </section>
  );
}
