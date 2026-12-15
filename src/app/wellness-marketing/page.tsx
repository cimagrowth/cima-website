import type { Metadata } from 'next';
import SolutionLanding, { type SolutionLandingProps } from '@/views/SolutionLanding';
import {
  getGrowthosMap,
  getPlatformStats,
  firstReplyCommitment,
  hasLiveFirstReply,
  FIRST_REPLY_SOURCE_SHORT,
  FORMS_CONNECT_LINE,
} from '@/lib/growthos-map';
import { specializeMap } from '@/lib/specialty-map';
import MapStrip from '@/components/map/MapStrip';
import { buildSolutionSchema } from '@/lib/solution-jsonld';
import { AUDIT_CTA, AUDIT_URL } from '@/content/audit';

const SLUG = 'wellness-marketing';
const TITLE = 'Wellness Center Marketing Software for Clinics | Cima';
const OG_TITLE = 'Wellness Center Marketing Software for Clinics';
const DESCRIPTION =
  'Wellness center marketing software that fills the calendar and keeps members active. GrowthOS handles instant replies, follow-up, rebooking and reviews in one platform your team runs.';

const content: SolutionLandingProps = {
  eyebrow: 'Wellness marketing',
  h1Lead: 'Keep every member booked,',
  h1Accent: 'renewed and coming back.',
  subhead:
    'Wellness is a relationship, not a one-time visit. GrowthOS automates instant replies, rebooking nudges, package reminders and win-backs, so no member drifts away when your clinic gets busy.',
  problem: {
    eyebrow: 'The problem',
    heading: 'Wellness clinics do not lose clients loudly.',
    accent: 'They lose them quietly.',
    paragraphs: [
      'A prospective client fills out a form after seeing your post, hears nothing back for a day, and moves on. That is the visible leak. The bigger one is invisible: members who quietly stop booking, packages that go unused, and lapsed clients who would happily return if anyone reached out. Wellness lives on lifetime value, and lifetime value dies from silence, not from a bad visit. Good wellness center marketing catches both.',
      'Most clinics lean on a busy front desk to handle intake, reminders, rebooking, and follow-up by hand. It slips, every week, and the recurring revenue you already earned walks out the door.',
    ],
    points: [
      'New inquiries arrive after hours and never get a timely reply.',
      'Members drift away with no one checking in.',
      'Unused packages and memberships quietly expire.',
      'Reviews and referrals, your cheapest growth, never get asked for.',
    ],
  },
  solution: {
    eyebrow: 'How GrowthOS solves it',
    heading: 'The same engine, tuned for wellness.',
    intro:
      'GrowthOS handles instant replies, follow-up, rebooking and reviews in one platform your team runs. It books new clients fast and keeps existing members active and renewing.',
    features: [
      {
        icon: 'zap',
        title: 'Instant inquiry response',
        body: 'Every new lead answered in seconds across web chat, SMS, WhatsApp, email, and social DMs, booked before they cool off.',
      },
      {
        icon: 'repeat',
        title: 'Membership retention & rebooking',
        body: "Automated flows that keep members active, prompt the next visit, and flag when someone's engagement is slipping so you can act before they lapse.",
      },
      {
        icon: 'bell',
        title: 'Follow-up for lapsed members',
        body: 'Rebooking and follow-up messages to your own patients and inquirers who opted in, including lapsed members and unused packages, recovering revenue you already earned.',
      },
      {
        icon: 'workflow',
        title: 'Stages that move themselves',
        body: 'Each pipeline stage sends what is needed, collects what is missing and moves the patient on when they book, pay or sign.',
      },
      {
        icon: 'megaphone',
        title: 'Ads that book appointments, measured',
        body: 'Campaigns in your own Google and Meta accounts, with healthcare keyword checks built in, measured against booked consults.',
      },
      {
        icon: 'star',
        title: 'Review velocity',
        body: 'Requests reviews automatically at the right moment after a visit, building the local reputation that drives more wellness clients.',
      },
      {
        icon: 'inbox',
        title: 'One unified inbox',
        body: 'Every client conversation across every channel in one place, with clean handoff to your team when a human is needed.',
      },
    ],
  },
  whyClinics: {
    eyebrow: 'Why wellness clinics',
    heading: 'Built for how wellness clinics actually grow.',
    intro:
      'Wellness runs on relationships and recurring revenue, not one-time transactions. Clients return often, buy packages and memberships, and stay for years when someone keeps in touch. GrowthOS is tuned for that model.',
    segments: [
      {
        title: 'Functional & integrative medicine',
        body: 'Long client relationships nurtured with consistent, personal follow-up at scale.',
      },
      {
        title: 'Hormone therapy & weight management',
        body: "Keep clients on-program with reminders, refills, and rebooking that don't depend on the front desk remembering.",
      },
      {
        title: 'IV therapy & recovery',
        body: 'Turn one-time visits into memberships and repeat bookings with automated follow-up.',
      },
      {
        title: 'Multi-service wellness centers',
        body: 'One system across every service line, location, and provider, consistent tone, unified reporting.',
      },
    ],
  },
  proofPoints: [
    'Instant multi-channel response',
    'Membership retention and rebooking',
    'Opted-in follow-up built in',
    'Leads flowing on day one',
  ],
  faqs: [
    {
      question: 'What is wellness center marketing software?',
      answer:
        'Wellness center marketing software helps clinics attract new clients, respond to inquiries instantly, and keep members active. GrowthOS combines ad account management, instant follow-up, rebooking and follow-up messages to your own patients and inquirers who opted in, and review requests in one platform built for wellness.',
    },
    {
      question: 'How does GrowthOS improve member retention?',
      answer:
        'It automates rebooking and membership nurture, and flags members whose engagement is slipping so your team can check in before they lapse, protecting the recurring revenue you already earned.',
    },
    {
      question: 'Can it follow up with lapsed clients automatically?',
      answer:
        'Yes. GrowthOS sends rebooking and follow-up messages to your own patients and inquirers who opted in, including lapsed clients with unused packages, with opt-out on every message.',
    },
    {
      question: 'Does it respond to inquiries across every channel?',
      answer:
        'Yes. GrowthOS answers web chat, SMS, WhatsApp, email, and social DMs in seconds from one unified inbox, so new clients book with you instead of the clinic that replied first.',
    },
    {
      question: 'Is GrowthOS HIPAA compliant?',
      answer:
        'Yes. GrowthOS is HIPAA compliant, and a Business Associate Agreement (BAA) is included with your account. Patient data is encrypted in transit and at rest. It also includes texting compliance and clinical AI guardrails.',
    },
    {
      question: 'Does it work with our existing tools?',
      answer:
        'Yes. GrowthOS integrates with common EHRs and connects to Salesforce, HubSpot, GoHighLevel and Zoho, so you can start on GrowthOS while still on your old CRM and move over fully when ready.',
    },
  ],
  related: {
    heading: 'Keep exploring',
    intro:
      'See how wellness marketing connects to the wider acquisition system, and read the playbooks behind it.',
    links: [
      {
        href: '/blog/why-your-clinic-loses-40-percent-of-inquiries',
        label: 'Why Clinics Lose Inquiries',
        description: 'The slow-response gap that quietly hands new clients to faster clinics.',
      },
      {
        href: '/blog/hidden-cost-tool-sprawl-clinic-disorganization',
        label: 'The Hidden Cost of Tool Sprawl',
        description: 'How scattered tools create the disorganization that leaks recurring revenue.',
      },
      {
        href: '/blog/patients-do-respond-debunking-unreachable-lead-myth',
        label: 'Patients Do Respond',
        description: 'Debunking the unreachable-lead myth behind lapsed clients and dead leads.',
      },
      {
        href: '/ai-agent',
        label: 'See the AI agent',
        description: 'The AI assistant that answers and rebooks clients around the clock, supervised by your team.',
      },
      {
        href: '/product#features',
        label: 'Explore the features',
        description: 'Ad account management, unified inbox, retention, and rebooking in one platform.',
      },
      {
        href: '/demo',
        label: 'Book a demo',
        description: 'See the software handle a sample wellness journey, not a generic walkthrough.',
      },
    ],
  },
  closing: {
    heading: 'Every quiet month is recurring revenue walking out the door.',
    // Filled from live platform figures in Page().
    body: '',
    primaryCta: { label: 'Book a Demo', href: '/demo' },
    secondaryCta: { label: AUDIT_CTA, href: AUDIT_URL },
  },
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'wellness center marketing',
    'wellness clinic CRM',
    'functional medicine marketing',
    'hormone therapy marketing',
    'wellness patient retention',
    'wellness center marketing software',
  ],
  alternates: { canonical: `/${SLUG}` },
  openGraph: {
    title: OG_TITLE,
    description: DESCRIPTION,
    url: `https://cimagrowth.com/${SLUG}`,
    siteName: 'Cima Growth Solutions',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: DESCRIPTION,
  },
};

export const revalidate = 3600;

export default async function Page() {
  const [map, stats] = await Promise.all([getGrowthosMap(), getPlatformStats()]);
  const mapSection = <MapStrip map={specializeMap(map, 'wellness')} />;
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
      <SolutionLanding
        {...content}
        closing={{
          ...content.closing,
          body: firstReplyCommitment(stats),
          // The source line belongs to the live figure only.
          note: hasLiveFirstReply(stats) ? FIRST_REPLY_SOURCE_SHORT : undefined,
          more: FORMS_CONNECT_LINE,
        }}
        mapSection={mapSection}
      />
    </>
  );
}
