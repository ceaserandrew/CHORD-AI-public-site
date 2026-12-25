import type { Metadata } from 'next';
import { Section } from '@/components/layout/Section';
import { CollaborateBriefForm } from '@/components/editorial/CollaborateBriefForm';

export const metadata: Metadata = {
  title: 'Collaborate',
  description:
    'Collaboration entry point for researchers, engineers, independent research groups, and institutions.',
};

export default function CollaboratePage() {
  return (
    <>
      <Section spacing="generous">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs text-ink-muted">
              Collaborate · Open Entry Point
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.35rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]">
              Work alongside CHORD AI.
            </h1>
            <p className="mt-5 max-w-[46ch] text-base leading-[1.7] text-ink-secondary">
              CHORD AI welcomes dialogue with researchers, systems engineers,
              independent research groups, and institutions exploring
              foundational questions in intelligence and organization.
            </p>

            <div className="mt-10 space-y-5 border-t border-border-hairline pt-7 text-sm">
              <div>
                <h2 className="font-sans text-xs font-medium text-ink-muted">
                  Direct Contact Channels
                </h2>
                <p className="mt-2 text-ink-secondary">
                  Official email addresses and institutional contact methods
                  will be published here once confirmed in CHORD AI&apos;s
                  company documentation.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:border-l lg:border-border-hairline lg:pl-12">
            <CollaborateBriefForm />
          </div>
        </div>
      </Section>
    </>
  );
}
