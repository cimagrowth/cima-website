import type { Metadata } from 'next';
import ChartView from '@/views/Chart';
import { generateBreadcrumbSchema } from '@/components/seo/schemas';

const TITLE = 'One patient record with AI Scribe and team tools | GrowthOS';
const DESCRIPTION =
  'Every conversation, call, visit, form and document on one patient record. AI Scribe writes the visit note, tasks and notes keep the team in step, and it connects to your EHR.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['patient record software', 'AI scribe for clinics', 'clinic team tasks and notes', 'EHR integration'],
  alternates: { canonical: '/chart' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://cimagrowth.com/chart',
    siteName: 'Cima Growth Solutions',
    type: 'website',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function ChartPage() {
  const schema = generateBreadcrumbSchema({
    items: [
      { name: 'Home', url: 'https://cimagrowth.com' },
      { name: 'Patient chart', url: 'https://cimagrowth.com/chart' },
    ],
  });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ChartView />
    </>
  );
}
