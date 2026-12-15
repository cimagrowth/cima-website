import type { Metadata } from 'next';
import MobileAppView from '@/views/MobileApp';
import { generateBreadcrumbSchema } from '@/components/seo/schemas';

const TITLE = "GrowthOS for iPhone: your clinic's front office in your pocket";
const DESCRIPTION =
  'Reply to patients, move them through your pipeline, book appointments, take clinic calls and record visit notes from your iPhone.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['clinic CRM iPhone app', 'patient inbox app', 'clinic calls app', 'AI scribe iPhone'],
  alternates: { canonical: '/app' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://cimagrowth.com/app',
    siteName: 'Cima Growth Solutions',
    type: 'website',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function MobileAppPage() {
  const schema = generateBreadcrumbSchema({
    items: [
      { name: 'Home', url: 'https://cimagrowth.com' },
      { name: 'Mobile app', url: 'https://cimagrowth.com/app' },
    ],
  });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <MobileAppView />
    </>
  );
}
