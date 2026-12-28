import type { Metadata } from 'next';
import { BusinessPageView } from '@/components/business/BusinessPageView';

export const metadata: Metadata = {
  title: 'Business & Enterprise',
  description:
    'Frontier intelligence built for every workflow. Deploy Thylas workspaces, persistent Global Shared Context (GSC), and governed WAM agents across your enterprise.',
};

export default function EnterpriseBusinessPage() {
  return <BusinessPageView />;
}
