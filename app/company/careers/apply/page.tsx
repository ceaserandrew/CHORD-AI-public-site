import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import {
  isAllowedCareerRoleId,
  resolveCareerRoleTitle,
} from '@/lib/careersData';
import { FullPageApplicationForm } from '@/components/careers/FullPageApplicationForm';

export const metadata: Metadata = buildPageMetadata({
  title: 'Apply to the Founder Team',
  description:
    'Submit your application to join the CHORD AI Founder Team across cloud deployment, visual narrative, agent collaboration, and meta-cognition research.',
  pathname: '/company/careers/apply',
  useDefaultOgImage: true,
});

interface CareersApplyPageProps {
  searchParams: Promise<{ role?: string | string[] }>;
}

export default async function CareersApplyPage({
  searchParams,
}: CareersApplyPageProps) {
  const resolvedParams = await searchParams;
  const rawRole = Array.isArray(resolvedParams.role)
    ? resolvedParams.role[0]
    : resolvedParams.role;
  const normalizedRole = typeof rawRole === 'string' ? rawRole.trim() : '';

  const initialRoleId =
    normalizedRole &&
    isAllowedCareerRoleId(normalizedRole) &&
    resolveCareerRoleTitle(normalizedRole)
      ? normalizedRole
      : 'general-interest';

  return <FullPageApplicationForm initialRoleId={initialRoleId} />;
}
