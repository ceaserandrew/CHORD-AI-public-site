import type { Metadata } from 'next';
import { buildPageMetadata, buildResearchSubpageGraph } from '@/lib/seo';
import {
  RESEARCH_AREA_DETAILS,
  RESEARCH_SAFETY_QUOTE,
  SAFETY_INVARIANTS,
  mapInvariantToRow,
  type ResearchDirectoryCard,
} from '@/lib/researchPortal';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { ResearchSubHeader } from '@/components/research/ResearchSubHeader';
import { ResearchEmblemHeader } from '@/components/research/ResearchEmblemHeader';
import { ResearchPublicationList } from '@/components/research/ResearchPublicationList';
import { ResearchDirectoryGrid } from '@/components/research/ResearchDirectoryGrid';
import { ResearchEditorialQuoteCard } from '@/components/research/ResearchEditorialQuoteCard';

export const metadata: Metadata = buildPageMetadata({
  title: 'Safety & Reliability — CHORD AI Lab',
  description:
    'Architectural invariants, review-gated delegation boundaries, append-only memory provenance, and epistemic calibration standards at CHORD AI Lab.',
  pathname: '/research/safety',
  useDefaultOgImage: true,
});

export default function ResearchSafetyPage() {
  const graph = buildResearchSubpageGraph({
    pathname: '/research/safety',
    name: 'CHORD AI Lab — Safety & Reliability',
    description:
      'Verification invariants and reliability architecture across CHORD AI Lab research and independent systems.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Research', path: '/research' },
      { name: 'Safety & Reliability', path: '/research/safety' },
    ],
  });

  const invariantRows = SAFETY_INVARIANTS.map(mapInvariantToRow);

  const connectedCards: ResearchDirectoryCard[] = [
    ...RESEARCH_AREA_DETAILS.map((area) => ({
      id: area.slug,
      title: area.shortLabel,
      subtitle: area.cardDescription,
      href: `/research/areas/${area.slug}`,
    })),
    {
      id: 'thylas',
      title: 'Thylas',
      subtitle: 'Standalone structured workspace featuring review-gated AI coworkers.',
      href: '/products/thylas',
    },
    {
      id: 'gsc',
      title: 'Global Shared Context (GSC)',
      subtitle: 'Standalone versioned memory protocol with append-only provenance.',
      href: '/products/gsc',
    },
  ];

  return (
    <div data-testid="research-safety-page" className="bg-white text-[#111315]">
      <JsonLdScript id="chord-research-safety-jsonld" data={graph} />
      <ResearchSubHeader />
      <ResearchEmblemHeader
        icon="shield-check"
        metaNote="CHORD-SR-01–05 · 02026"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Research', href: '/research' },
          { label: 'Safety & Reliability' },
        ]}
        title="Safety & reliability"
        paragraphs={[
          'At CHORD AI Lab, safety is treated as an architectural systems property rather than a late-stage wrapper. Reliable human–agent collaboration depends on explicit permission boundaries, inspectable memory provenance, and verifiable failure containment built directly into the stack.',
          'Each standard below documents a concrete invariant audited across our research prototypes and independent software specifications. Open any protocol preview to inspect its verification criteria and citation record.',
        ]}
      />
      <ResearchPublicationList
        heading="Verification Invariants"
        subcopy="Core architectural reliability commitments audited across CHORD AI Lab’s 02026 research and systems tracks."
        rows={invariantRows}
        seeMoreHref="/research/reports"
        seeMoreLabel="View Reports"
        sectionTestId="research-safety-invariants"
      />
      <ResearchDirectoryGrid
        heading="Connected tracks & systems"
        subcopy="Explore the research domains and independent CHORD AI systems where these invariants are evaluated."
        cards={connectedCards}
        actionHref="/developers/open-source"
        actionLabel="Inspect Open Source"
        sectionTestId="research-safety-directory"
      />
      <ResearchEditorialQuoteCard quote={RESEARCH_SAFETY_QUOTE} />
    </div>
  );
}
