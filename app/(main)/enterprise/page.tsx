import type { Metadata } from 'next';
import { buildEnterprisePageGraph, buildPageMetadata } from '@/lib/seo';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { BusinessPageView } from '@/components/business/BusinessPageView';

export const metadata: Metadata = buildPageMetadata({
  title: 'Enterprise AI & Custom Deployment',
  description:
    'Partner with CHORD AI Group for custom enterprise deployments, governed agent infrastructure, and persistent shared context across complex workflows.',
  pathname: '/enterprise',
  keywords: [
    'CHORD AI Enterprise',
    'enterprise AI infrastructure',
    'custom AI deployment',
    'governed agents',
  ],
});

export default function EnterpriseBusinessPage() {
  const enterpriseGraph = buildEnterprisePageGraph();

  return (
    <>
      <JsonLdScript id="chord-enterprise-jsonld" data={enterpriseGraph} />
      <BusinessPageView />
    </>
  );
}
