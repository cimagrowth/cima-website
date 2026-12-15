import type { Metadata } from 'next';
import SolutionLanding, { type SolutionLandingProps } from '@/views/SolutionLanding';
import { getGrowthosMap } from '@/lib/growthos-map';
import { specializeMap } from '@/lib/specialty-map';
import MapStrip from '@/components/map/MapStrip';
import { buildSolutionSchema } from '@/lib/solution-jsonld';
import { AUDIT_CTA, AUDIT_URL } from '@/content/audit';

const SLUG = 'med-spa-marketing';
const TITLE = 'Med Spa Marketing Software for Aesthetic Clinics | Cima';
const DESCRIPTION =
  'Med spa marketing software for aesthetic clinics. GrowthOS handles instant follow-up, membership, rebooking, no-show recovery, review requests and ad account management in one platform your team runs.';

const content: SolutionLandingProps = {
  eyebrow: 'Med spa marketing',
  h1Lead: 'Keep every chair full,',
  h1Accent: 'without your front desk chasing anyone.',
  subhead:
    'An empty chair is lost revenue you never get back. GrowthOS automates instant replies, no-show recovery, rebooking and memberships, so no client slips away when your med spa gets busy.',
  problem: {
    eyebrow: 'The problem',
    heading: 'In aesthetics, the fast clinic wins',
    accent: 'and the slow one stays empty.',
    paragraphs: [
      'Med spa clients decide quickly and shop around. They message three clinics on Instagram on a Friday night and book with whoever answers first. If your front desk replies on Monday, the appointment is already gone. Speed is not a nice-to-have in aesthetics, it is the whole game, and the first job of med spa marketing.',
      'Then there is the back half of the business. No-shows, unfilled gaps, and clients who never rebook quietly drain revenue every week. Memberships and packages only pay off if someone keeps them active. Most clinics rely on a busy front desk to do all of that by hand, and it slips.',
    ],
    points: [
      'Inquiries arrive after hours and on weekends, when nobody is at the desk.',
      'No-shows leave gaps that never get filled.',
      'Clients finish a treatment and are never invited back.',
      'Reviews, the lifeblood of local aesthetics, get requested inconsistently.',
    ],
  },
  solution: {
    eyebrow: 'How GrowthOS solves it',
    heading: 'The same engine, tuned for aesthetics.',
    intro:
      'GrowthOS handles instant replies, follow-up, rebooking and reviews in one platform your team runs. It books new clients fast and keeps existing ones coming back.',
    features: [
      {
        icon: 'zap',
        title: 'Instant inquiry response',
        body: 'Every DM, form, and text gets a real reply in seconds, day or night, so you win the clients who book with whoever answers first.',
      },
      {
        icon: 'megaphone',
        title: 'Ads that book appointments, measured',
        body: 'Draft treatment promotions with AI, then publish them from your own ad accounts.',
      },
      {
        icon: 'calendar',
        title: 'No-show recovery',
        body: 'Automated reminders and rebooking flows fill gaps and recover appointments before they become lost revenue.',
      },
      {
        icon: 'workflow',
        title: 'Stages that move themselves',
        body: 'Each pipeline stage sends what is needed, collects what is missing and moves the patient on when they book, pay or sign.',
      },
      {
        icon: 'repeat',
        title: 'Membership and rebooking',
        body: 'GrowthOS keeps members and package clients active with rebooking and follow-up messages to your own patients and inquirers who opted in, lifting lifetime value.',
      },
      {
        icon: 'star',
        title: 'Review velocity',
        body: 'Automatically request reviews at the right moment to build the local reputation that drives more aesthetic clients.',
      },
      {
        icon: 'inbox',
        title: 'One unified inbox',
        body: 'Instagram, SMS, WhatsApp, web chat, and email in one place, so no inquiry slips through the cracks.',
      },
    ],
  },
  whyClinics: {
    eyebrow: 'Why aesthetic clinics',
    heading: 'Built for how med spa clients actually buy.',
    intro:
      'Aesthetics moves faster than almost any other specialty. Clients decide in minutes, return often, and trust the clinics their friends review well. GrowthOS is tuned for that pace.',
    segments: [
      {
        title: 'Single-location med spas',
        body: 'Compete with bigger clinics on speed. GrowthOS answers every inquiry instantly so a small team never loses a booking to a slow reply.',
      },
      {
        title: 'Multi-location aesthetics',
        body: 'Consistent response, rebooking, and reviews across every location, managed from one platform with one inbox.',
      },
      {
        title: 'Injectables and skin',
        body: 'Repeat-treatment models live on rebooking. GrowthOS keeps clients on schedule for their next appointment automatically.',
      },
      {
        title: 'Wellness and body',
        body: 'Package and membership programs depend on retention. GrowthOS keeps clients engaged and renewing without manual follow-up.',
      },
    ],
  },
  proofPoints: [
    'Instant DM and SMS response',
    'No-show recovery and rebooking',
    'Review velocity built in',
    'Leads flowing on day one',
  ],
  faqs: [
    {
      question: 'What is med spa marketing software?',
      answer:
        'Med spa marketing software helps aesthetic clinics attract new clients, respond to inquiries, and keep clients rebooking. GrowthOS combines ads, instant follow-up, membership, no-show recovery, and review requests in one platform built for aesthetics.',
    },
    {
      question: 'How does GrowthOS help with no-shows?',
      answer:
        'GrowthOS sends automated reminders and rebooking flows that confirm appointments and fill gaps when a client cancels, so empty slots get recovered instead of becoming lost revenue.',
    },
    {
      question: 'Can it respond to Instagram and SMS inquiries automatically?',
      answer:
        'Yes. GrowthOS answers Instagram DMs, SMS, WhatsApp, web chat, and email in seconds from one unified inbox, which is critical in aesthetics where clients book with whoever replies first.',
    },
    {
      question: 'Does GrowthOS help get more reviews?',
      answer:
        'Yes. GrowthOS requests reviews automatically at the right moment after a visit, building the local reputation and review velocity that drives more aesthetic clients.',
    },
    {
      question: 'How quickly can a med spa get started?',
      answer:
        'GrowthOS ships pre-built for aesthetics, so your team can start responding to inquiries and recovering no-shows soon after setup.',
    },
  ],
  related: {
    heading: 'Keep exploring',
    intro: 'See how med spa marketing connects to the wider acquisition system.',
    links: [
      {
        href: '/patient-acquisition',
        label: 'Patient acquisition',
        description: 'The full system for filling your calendar with specialty-clinic clients.',
      },
      {
        href: '/medical-practice-marketing',
        label: 'Medical practice marketing',
        description: 'Replace disconnected tools with one platform your team runs.',
      },
      {
        href: '/patient-engagement-platform',
        label: 'Patient engagement platform',
        description: 'Multi-channel engagement that converts and retains, not just messages.',
      },
      {
        href: '/product',
        label: 'See the GrowthOS platform',
        description: 'Ads, inbox and rebooking in one platform your team runs.',
      },
    ],
  },
  closing: {
    heading: 'See your med spa stay full.',
    body: 'Thirty minutes. See the software answer inquiries, recover no-shows, and rebook clients for an aesthetic clinic, not a generic demo.',
    primaryCta: { label: 'Book a Demo', href: '/demo' },
    secondaryCta: { label: AUDIT_CTA, href: AUDIT_URL },
  },
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'med spa marketing',
    'med spa marketing software',
    'aesthetic clinic marketing',
    'medical spa marketing',
    'med spa software',
    'med spa CRM',
  ],
  alternates: { canonical: `/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `https://cimagrowth.com/${SLUG}`,
    siteName: 'Cima Growth Solutions',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const revalidate = 3600;

export default async function Page() {
  const map = await getGrowthosMap();
  const mapSection = <MapStrip map={specializeMap(map, 'aesthetics')} />;
  const schema = buildSolutionSchema({
    slug: SLUG,
    name: TITLE,
    description: DESCRIPTION,
    faqs: content.faqs,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SolutionLanding {...content} mapSection={mapSection} />
    </>
  );
}
