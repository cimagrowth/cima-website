import type { Metadata } from 'next';
import Growth from '@/views/Growth';
import AuditMapPreview from '@/components/growth/AuditMapPreview';
import { getGrowthosMap } from '@/lib/growthos-map';

const TITLE = 'Free Clinic Growth Audit: see where your clinic leaks | Cima Growth';
const DESCRIPTION =
  'Answer a few questions about your patient journey. We place every answer on all nine stages of the GrowthOS Map and send a report of which stages are leaking, what one more patient is worth to your clinic, and the modules that close each leak. Your report arrives in your inbox in a few minutes.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://cimagrowth.com/growth' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://cimagrowth.com/growth',
    siteName: 'Cima Growth Solutions',
    images: [
      {
        url: '/og-growth.png',
        width: 1200,
        height: 630,
        alt: 'Clinic Growth Audit by Cima Growth Solutions',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-growth.png'],
  },
};

export const revalidate = 3600;

export default async function Page() {
  const map = await getGrowthosMap();
  return <Growth mapPreview={<AuditMapPreview map={map} />} />;
}
