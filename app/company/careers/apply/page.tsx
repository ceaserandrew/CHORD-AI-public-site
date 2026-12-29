import type { Metadata } from 'next';
import {
  isAllowedCareerRoleId,
  resolveCareerRoleTitle,
} from '@/lib/careersData';
import { FullPageApplicationForm } from '@/components/careers/FullPageApplicationForm';

export const metadata: Metadata = {
  title: 'Apply — Founder Team',
  description:
    'Apply to join the CHORD AI Founder Team across cloud deployment, visual narrative, agent collaboration, meta-cognition, and convergence research.',
};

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
