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

const SLUG = 'regenerative-medicine-marketing';
const TITLE = 'Regenerative Medicine Marketing Software for Clinics | Cima';
const OG_TITLE = 'Regenerative Medicine Marketing Software for Clinics';
const DESCRIPTION =
  'Regenerative medicine software for high-ticket clinics. GrowthOS gives regenerative clinics instant inquiry response, education follow-up and ad account management that books consults.';

const content: SolutionLandingProps = {
  eyebrow: 'Regenerative medicine marketing',
  h1Lead: 'Every regenerative inquiry educated,',
  h1Accent: 'followed up and booked.',
  subhead:
    'Regenerative treatments are high-ticket and high-consideration, patients research for weeks and need to trust you before they commit. GrowthOS automates instant answers, education-led follow-up and consult reminders, so weeks-long decisions don\'t fall through the cracks when your clinic gets busy.',
  problem: {
    eyebrow: 'The problem',
    heading: 'In regenerative medicine, trust is the whole sale',
    accent: 'and trust takes follow-up.',
    paragraphs: [
      "A patient considering PRP, stem cell, or peptide therapy is spending real money on a decision they don't fully understand yet. They read everything, compare clinics, and hesitate. They need education, reassurance, and answers, delivered patiently over time. One fast reply won't close them, and neither will a hard sell. What closes them is a clinic that shows up consistently, informs them, and earns trust across the whole decision. That is the job of regenerative medicine marketing.",
      "Most clinics can't do that by hand. The inquiry comes in, someone replies once, and the follow-up that would have built trust never happens, so a high-value patient quietly goes cold.",
    ],
    points: [
      'High-ticket inquiries get one reply, then silence.',
      'Patients need education and reassurance the front desk has no time to send.',
      'Compliance risk is high, the wrong claim in a message is a real liability.',
      'Consult no-shows and unfollowed leads waste expensive traffic.',
    ],
  },
  solution: {
    eyebrow: 'How GrowthOS solves it',
    heading: 'The same engine, tuned for regenerative medicine.',
    intro:
      'GrowthOS handles instant replies, follow-up, rebooking and reviews in one platform your team runs, built for a long, high-consideration, high-ticket decision.',
    features: [
      {
        icon: 'zap',
        title: 'Instant response, then patient nurture',
        body: 'Answers every inquiry in seconds, then follows up over days and weeks with the education and reassurance a high-consideration decision requires.',
      },
      {
        icon: 'sparkles',
        title: 'Education-led follow-up',
        body: 'Delivers the right explainer, proof point, or answer at the right stage, building the trust that turns a researcher into a booked consult.',
      },
      {
        icon: 'workflow',
        title: 'Stages that move themselves',
        body: 'Each pipeline stage sends what is needed, collects what is missing and moves the patient on when they book, pay or sign.',
      },
      {
        icon: 'shield',
        title: 'Guardrails you control',
        body: 'Clinical AI guardrails know what regenerative marketing must never claim, keeping every message on the right side of the line.',
      },
      {
        icon: 'megaphone',
        title: 'Ads measured against booked consults',
        body: 'Campaigns in your own Google and Meta accounts, with healthcare keyword checks built in, measured against booked consults.',
      },
      {
        icon: 'calendar',
        title: 'Consult protection & follow-up',
        body: 'Reminders that reduce expensive no-shows, plus rebooking and follow-up messages to your own patients and inquirers who opted in, including inquirers who went quiet mid-decision.',
      },
      {
        icon: 'inbox',
        title: 'One unified inbox',
        body: 'Every patient conversation across every channel in one place, with clean handoff to your team when a human is needed.',
      },
    ],
  },
  whyClinics: {
    eyebrow: 'Why regenerative clinics',
    heading: 'Built for how regenerative patients actually decide.',
    intro:
      'Regenerative medicine is a high-ticket, education-heavy, compliance-sensitive decision unlike almost any other specialty. Patients research for weeks, compare clinics, and commit only once they trust you. GrowthOS is tuned for that reality.',
    segments: [
      {
        title: 'Orthopedic & joint regeneration',
        body: 'Nurture patients weighing PRP or cell therapy against surgery with education that builds confidence.',
      },
      {
        title: 'Stem cell & cellular therapy',
        body: 'Long, research-heavy decisions supported with consistent, compliant follow-up.',
      },
      {
        title: 'PRP & peptide therapy',
        body: 'Convert curiosity into consults with timely answers and proof at each stage.',
      },
      {
        title: 'Multi-location regenerative groups',
        body: 'Consistent tone, compliance, and reporting across every location and provider.',
      },
    ],
  },
  proofPoints: [
    'Instant multi-channel response',
    'Education-led nurture',
    'HIPAA compliant, BAA included',
    'Leads flowing on day one',
  ],
  faqs: [
    {
      question: 'What is regenerative medicine marketing software?',
      answer:
        'Regenerative medicine marketing software helps high-ticket clinics attract patients, respond instantly, and nurture them through a long, education-heavy decision. GrowthOS combines ad account management, instant response, education-led follow-up, and rebooking and follow-up messages to your own patients and inquirers who opted in in one platform.',
    },
    {
      question: 'How does GrowthOS handle a long, high-consideration decision?',
      answer:
        'It follows up over days and weeks with the right education and reassurance at each stage, building the trust a high-ticket regenerative decision requires instead of relying on a single reply.',
    },
    {
      question: 'How do the guardrails work with regenerative marketing rules?',
      answer:
        'Clinical AI guardrails keep AI replies inside the claims rules you set. Your team has final say on what is allowed.',
    },
    {
      question: 'Can it respond to inquiries automatically across channels?',
      answer:
        'Yes. GrowthOS answers web chat, SMS, WhatsApp, email, and social DMs in seconds from one unified inbox, critical for high-ticket patients who reward the clinic that responds first and best.',
    },
    {
      question: 'Is GrowthOS HIPAA compliant?',
      answer:
        'Yes. GrowthOS is HIPAA compliant, and a Business Associate Agreement (BAA) is included with your account. Patient data is encrypted in transit and at rest. It also includes A2P 10DLC texting compliance and clinical AI guardrails.',
    },
    {
      question: 'Does it work with our EHR or existing CRM?',
      answer:
        'Yes. GrowthOS integrates with common EHRs and connects to Salesforce, HubSpot, GoHighLevel and Zoho, so you can start on GrowthOS while still on your old CRM and move over fully when ready.',
    },
  ],
  related: {
    heading: 'Keep exploring',
    intro:
      'See how regenerative medicine marketing connects to the wider acquisition system, and read the playbooks behind it.',
    links: [
      {
        href: '/blog/13-hour-patient-fertility-clinic-response-time-revenue',
        label: 'Why reply speed decides who books',
        description: 'Where high-ticket clinics leak patients between inquiry and booked consult.',
      },
      {
        href: '/blog/trust-stack-hipaa-badge-form-abandonment-fertility-clinics',
        label: 'The T.R.U.S.T. Stack',
        description: 'How HIPAA signals and form design build the trust a high-ticket decision needs.',
      },
      {
        href: '/blog/why-your-clinic-loses-40-percent-of-inquiries',
        label: 'Why Clinics Lose Inquiries',
        description: 'The slow-response gap that quietly hands expensive leads to faster clinics.',
      },
      {
        href: '/ai-agent',
        label: 'See the AI agent',
        description: 'The AI assistant that answers, educates, and follows up with high-ticket patients around the clock, supervised by your team.',
      },
      {
        href: '/product#features',
        label: 'Explore the features',
        description: 'Ad account management, unified inbox, education-led nurture, and rebooking in one platform.',
      },
      {
        href: '/demo',
        label: 'Book a demo',
        description: 'See the software handle a sample regenerative journey, not a generic walkthrough.',
      },
    ],
  },
  closing: {
    heading: "Every high-ticket lead you don't follow up with is a competitor's consult.",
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
    'regenerative medicine marketing',
    'regenerative medicine CRM',
    'stem cell clinic marketing',
    'PRP marketing',
    'regenerative patient acquisition',
    'regenerative medicine marketing software',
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
  const mapSection = <MapStrip map={specializeMap(map, 'regenerative')} />;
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
