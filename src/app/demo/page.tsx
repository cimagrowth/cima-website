import type { Metadata } from 'next';
import Demo from '@/views/Demo';

export const metadata: Metadata = {
  title: 'Book a Demo | Cima Growth Solutions',
  description: 'A 30-minute call on your patient journey. See how GrowthOS answers, follows up and moves every patient forward, then explore your own account.',
  keywords: [
    'GrowthOS demo', 'book a demo', 'healthcare CRM demo',
    'patient engagement demo', 'AI healthcare software trial', 'clinic software demo',
  ],
  alternates: { canonical: 'https://cimagrowth.com/demo' },
  openGraph: {
    title: 'Book a Demo | Cima Growth Solutions',
    description: 'A 30-minute call on your patient journey. See how GrowthOS answers, follows up and moves every patient forward, then explore your own account.',
    url: 'https://cimagrowth.com/demo',
    siteName: 'Cima Growth Solutions',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Book a Demo | Cima Growth Solutions',
    description: 'A 30-minute call on your patient journey. See how GrowthOS answers, follows up and moves every patient forward, then explore your own account.',
  },
};

export default function Page() {
  return <Demo />;
}
