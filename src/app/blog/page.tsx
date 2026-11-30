import type { Metadata } from 'next';
import Blog from '@/views/Blog';
import { getPublishedPosts } from '@/lib/blog-data';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Patient leakage blog for specialty clinics | Cima Growth',
  description: 'Practical notes on answering every inquiry, following up, and keeping patients, from 20 years in fertility and 100+ clinics.',
  keywords: [
    'clinic growth strategies', 'patient engagement tips', 'fertility clinic marketing',
    'med spa growth', 'healthcare marketing blog', 'patient retention strategies',
    'medical practice growth', 'wellness center marketing', 'regenerative medicine marketing',
  ],
  alternates: { canonical: 'https://cimagrowth.com/blog' },
  openGraph: {
    title: 'Patient leakage blog for specialty clinics | Cima Growth',
    description: 'Practical notes on answering every inquiry, following up, and keeping patients, from 20 years in fertility and 100+ clinics.',
    url: 'https://cimagrowth.com/blog',
    siteName: 'Cima Growth Solutions',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Patient leakage blog for specialty clinics | Cima Growth',
    description: 'Practical notes on answering every inquiry, following up, and keeping patients, from 20 years in fertility and 100+ clinics.',
  },
};

export default async function Page() {
  const posts = await getPublishedPosts(24);
  return <Blog posts={posts} />;
}
