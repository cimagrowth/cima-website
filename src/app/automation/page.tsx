import type { Metadata } from 'next';
import AutomationView from '@/views/Automation';
import { generateBreadcrumbSchema } from '@/components/seo/schemas';

const TITLE = 'Clinic automation that lives where the work happens | GrowthOS';
const DESCRIPTION =
  'In GrowthOS every form, pipeline stage and calendar carries its own rules. Stages act when a patient arrives, collect what is missing, move patients on when a condition is met and follow up when they stall. No separate flowchart to maintain.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['clinic automation software', 'patient pipeline automation', 'healthcare CRM automation', 'patient follow-up automation'],
  alternates: { canonical: '/automation' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://cimagrowth.com/automation',
    siteName: 'Cima Growth Solutions',
    type: 'website',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function AutomationPage() {
  const schema = generateBreadcrumbSchema({
    items: [
      { name: 'Home', url: 'https://cimagrowth.com' },
      { name: 'Automation', url: 'https://cimagrowth.com/automation' },
    ],
  });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <AutomationView />
    </>
  );
}
