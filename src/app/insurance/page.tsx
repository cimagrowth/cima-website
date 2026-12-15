import type { Metadata } from 'next';
import InsuranceView from '@/views/Insurance';
import { generateBreadcrumbSchema } from '@/components/seo/schemas';

const TITLE = 'Insurance verification and patient payments for clinics | GrowthOS';
const DESCRIPTION =
  "GrowthOS collects each patient's insurance, checks coverage with the payer before the consult, and carries on to estimates, payments, claims and denials. Built into your pipeline stages.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['insurance verification software for clinics', 'patient insurance eligibility check', 'clinic patient payments', 'healthcare claims and denials software'],
  alternates: { canonical: '/insurance' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://cimagrowth.com/insurance',
    siteName: 'Cima Growth Solutions',
    type: 'website',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function InsurancePage() {
  const schema = generateBreadcrumbSchema({
    items: [
      { name: 'Home', url: 'https://cimagrowth.com' },
      { name: 'Insurance and Payments', url: 'https://cimagrowth.com/insurance' },
    ],
  });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <InsuranceView />
    </>
  );
}
