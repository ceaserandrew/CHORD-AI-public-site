'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import {
  BUSINESS_DEPARTMENTS,
  resolveDepartmentById,
  type BusinessDepartmentId,
} from '@/lib/businessData';
import { cn } from '@/lib/utils';

export function BusinessTeamAccordion() {
  const [activeDeptId, setActiveDeptId] =
    useState<BusinessDepartmentId>('finance');

  const activeDept = resolveDepartmentById(activeDeptId);

  return (
    <section
      aria-label="CHORD AI across every enterprise team"
      data-testid="business-team-section"
      className="bg-white py-20 text-[#0A0A0A] sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-sans text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.14] tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]">
            Put CHORD to work across every team
          </h2>
          <p className="mt-3 font-sans text-sm text-[#525252] sm:text-[15px]">
            Frontier reasoning and persistent context built for daily enterprise
            work
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Vertical Department Accordion */}
          <div
            role="list"
            aria-label="Enterprise departments"
            className="divide-y divide-[#EAEAEA] border-b border-[#EAEAEA] lg:col-span-4"
          >
            {BUSINESS_DEPARTMENTS.map((dept) => {
              const isOpen = dept.id === activeDept.id;
              return (
                <div key={dept.id} role="listitem" className="py-4 first:pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveDeptId(dept.id)}
                    aria-expanded={isOpen}
                    aria-controls={`dept-panel-${dept.id}`}
                    className={cn(
                      'flex w-full cursor-pointer items-center justify-between text-left font-sans transition-colors duration-150',
                      isOpen
                        ? 'text-[1.18rem] font-semibold tracking-[-0.02em] text-[#0A0A0A]'
                        : 'text-[15px] font-medium text-[#404040] hover:text-[#0A0A0A]'
                    )}
                  >
                    <span>{dept.label}</span>
                  </button>

                  {isOpen && (
                    <div
                      id={`dept-panel-${dept.id}`}
                      className="mt-3 space-y-3.5 pr-2"
                    >
                      <p className="font-sans text-[13.5px] leading-[1.6] text-[#525252]">
                        {dept.description}
                      </p>
                      <Link
                        href={dept.href}
                        className="inline-block border-b border-[#0A0A0A] pb-0.5 font-sans text-[13.5px] font-medium text-[#0A0A0A] transition-colors hover:border-[#1FA3FF] hover:text-[#1FA3FF]"
                      >
                        Learn more
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Framed Typographic & Live Artifact Showcase */}
          <div
            data-testid="business-team-stage"
            className="flex min-h-[460px] flex-col justify-between rounded-2xl border border-[#E5E5E5] bg-white p-7 sm:p-11 lg:col-span-8"
          >
            {/* Quiet Unboxed Top Metadata Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0F0F0] pb-4 text-xs text-[#737373]">
              <span className="font-sans font-medium text-[#0A0A0A]">
                {activeDept.label} Workspace
              </span>
              <span className="font-mono text-[11.5px] tabular-nums text-[#525252]">
                {activeDept.gscUri} · {activeDept.revision}
              </span>
            </div>

            {/* Center Monumental Reference-Style Typographic Statement */}
            <div className="my-auto py-10 text-center sm:py-12">
              <p className="mx-auto max-w-[26ch] font-sans text-[clamp(1.65rem,3.1vw,2.5rem)] font-semibold leading-[1.18] tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]">
                <span className="block text-[#737373] font-medium">
                  {activeDept.statementLead}
                </span>
                <span className="mt-1.5 block text-[#0A0A0A]">
                  {activeDept.statementEmphasis}
                </span>
              </p>
            </div>

            {/* Bottom Operational Artifact & Quantified Outcome Strip */}
            <div className="grid grid-cols-1 gap-6 border-t border-[#F0F0F0] pt-6 sm:grid-cols-12 sm:items-end">
              <div className="sm:col-span-8">
                <p className="font-mono text-xs font-medium text-[#0A0A0A]">
                  {activeDept.artifactTitle}
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {activeDept.highlights.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2 font-sans text-[13px] leading-snug text-[#525252]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1FA3FF]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#F0F0F0] pt-4 sm:col-span-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <p
                  data-testid="team-stage-metric"
                  className="font-mono text-2xl font-semibold tracking-[-0.02em] tabular-nums text-[#0A0A0A]"
                >
                  {activeDept.outcomeMetric}
                </p>
                <p className="mt-1 font-sans text-xs leading-snug text-[#737373]">
                  {activeDept.outcomeContext}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
