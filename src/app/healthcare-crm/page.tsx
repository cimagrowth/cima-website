import type { Metadata } from 'next';
import SolutionLanding, { type SolutionLandingProps } from '@/views/SolutionLanding';
import { getGrowthosMap } from '@/lib/growthos-map';
import MapStrip from '@/components/map/MapStrip';
import { buildSolutionSchema } from '@/lib/solution-jsonld';
import { AUDIT_CTA, AUDIT_URL } from '@/content/audit';
import { FOLLOWUP_NAME } from '@/content/capabilities';

const SLUG = 'healthcare-crm';
const TITLE = 'Healthcare CRM Built for Patient Acquisition | Cima';
const DESCRIPTION =
  'GrowthOS is the healthcare CRM that does not just store patients, it acquires and retains them. Built for fertility, aesthetics, and wellness clinics.';

const content: SolutionLandingProps = {
  eyebrow: 'Healthcare CRM',
  h1Lead: 'The healthcare CRM',
  h1Accent: 'that follows up for you.',
  subhead:
    'Your CRM stores patients. It does not acquire them. GrowthOS automates every reply, follow-up and rebooking, so no patient falls through the cracks when you get busy.',
  problem: {
    eyebrow: 'The problem',
    heading: 'Most CRMs are a filing cabinet',
    accent: 'you still have to fill by hand.',
    paragraphs: [
      'Salesforce, HubSpot, and the generic medical CRMs are strong at storing contacts. They give you fields, pipelines, and reports. The follow-up that moves a patient to the next stage is work your team has to build and run.',
      'For a specialty clinic, that gap is expensive. A new patient inquiry is worth far more over a patient\'s lifetime, and the clinic that responds first usually wins. A CRM that only logs the lead after it goes cold is not acquisition software. It is a record of what you missed.',
    ],
    points: [
      'Generic CRMs log the inquiry but never answer it.',
      'Speed to lead decides who books, and manual follow-up is always too slow.',
      'Tool sprawl spreads patient data across an ads manager, a chatbot, an inbox, and a spreadsheet.',
      'Reporting tells you what happened last month, not who needs a reply right now.',
    ],
  },
  solution: {
    eyebrow: 'How GrowthOS solves it',
    heading: 'Everything a CRM does, plus the team that does the work inside it.',
    intro:
      'GrowthOS has the contacts, pipelines, scoring, inbox, and reporting you expect from a CRM. Built-in AI helps your staff reply to inquiries, follow up and rebook, so the records fill themselves.',
    features: [
      {
        icon: 'megaphone',
        title: 'Inquiry capture',
        body: 'Connect your own ad accounts and see which campaigns produce booked consults.',
      },
      {
        icon: 'zap',
        title: 'Instant speed to lead',
        body: 'Every inquiry gets a personal, accurate reply in seconds across web chat, SMS, email, and social, day or night.',
      },
      {
        icon: 'filter',
        title: FOLLOWUP_NAME,
        body: 'GrowthOS works each pipeline stage, chasing the inquiries that stall before a consultation instead of letting them go quiet.',
      },
      {
        icon: 'workflow',
        title: 'Stages that move themselves',
        body: 'Each pipeline stage sends what is needed, collects what is missing and moves the patient on when they book, pay or sign.',
      },
      {
        icon: 'inbox',
        title: 'Unified inbox and pipelines',
        body: 'Web chat, SMS, WhatsApp, LINE, email, and DMs in one place, with visual pipelines, lead scoring, and clean records.',
      },
      {
        icon: 'repeat',
        title: 'Retention and rebooking',
        body: 'Membership reminders, rebooking and follow-up messages to your own patients and inquirers who opted in, keep existing patients active long after the first visit.',
      },
      {
        icon: 'chart',
        title: 'Reporting that drives action',
        body: 'Funnel and pipeline reporting show exactly where revenue leaks, and the AI acts on it rather than waiting for you to read a dashboard.',
      },
    ],
  },
  whyClinics: {
    eyebrow: 'Why specialty clinics',
    heading: 'Built for the clinics generic CRMs ignore.',
    intro:
      'A horizontal CRM treats a fertility patient, a med spa client, and a software trial the same way. Specialty care does not work like that. GrowthOS is built around the patient journey in regulated, high-consideration healthcare.',
    segments: [
      {
        title: 'Fertility and reproductive medicine',
        body: 'Long, emotional decision cycles need consistent, warm follow-up. GrowthOS keeps every inquiry engaged from first question to first consultation without burning out your front desk.',
      },
      {
        title: 'Aesthetics and med spa',
        body: 'High volume, fast decisions, and repeat treatments. GrowthOS handles rebooking, packages, and no-show recovery so revenue does not depend on manual reminders.',
      },
      {
        title: 'Regenerative medicine',
        body: 'High-ticket consults need education and trust before a patient commits. GrowthOS nurtures inquiries with the right information at the right moment.',
      },
      {
        title: 'Wellness and longevity',
        body: 'Membership and program models live or die on retention. GrowthOS keeps members engaged and renews them on schedule.',
      },
    ],
  },
  proofPoints: [
    'Built for specialty clinics',
    'HIPAA compliant, BAA included',
    'Multi-channel by default',
    'Leads flowing on day one',
  ],
  faqs: [
    {
      question: 'What is a healthcare CRM?',
      answer:
        'A healthcare CRM is software that manages patient and prospective-patient relationships, including contact records, pipelines, communication history, and reporting. GrowthOS goes further than a traditional CRM by actively acquiring and retaining patients, not just storing their data.',
    },
    {
      question: 'How is GrowthOS different from Salesforce or HubSpot?',
      answer:
        'Salesforce and HubSpot are broad platforms. GrowthOS connects to both, so a clinic can start while still on one and move over fully when ready. GrowthOS is purpose-built for specialty clinics, with built-in AI that helps your staff reply to inquiries, follow up and rebook, so the records fill themselves.',
    },
    {
      question: 'Is GrowthOS suitable for a small clinic?',
      answer:
        'Yes. GrowthOS is designed for independent and multi-location specialty clinics that do not have a large marketing or front-desk team. It does the work a bigger staff would, which is exactly where small clinics lose the most patients today.',
    },
    {
      question: 'Can GrowthOS work with the CRM we already use?',
      answer:
        "Yes. Start while you're still on it. GrowthOS connects to Salesforce, HubSpot and GoHighLevel and imports your contacts, deals and history, so your team can move over fully on its own timeline.",
    },
    {
      question: 'How quickly can a healthcare CRM be live?',
      answer:
        'GrowthOS ships pre-built for your specialty, rather than requiring weeks of configuration.',
    },
  ],
  related: {
    heading: 'Keep exploring',
    intro: 'See how the healthcare CRM fits into the wider patient acquisition system.',
    links: [
      {
        href: '/patient-acquisition',
        label: 'Patient acquisition',
        description: 'The full system for filling your calendar with specialty-clinic patients.',
      },
      {
        href: '/patient-engagement-platform',
        label: 'Patient engagement platform',
        description: 'Multi-channel engagement that converts and retains, not just messages.',
      },
      {
        href: '/medical-practice-marketing',
        label: 'Medical practice marketing',
        description: 'Replace disconnected tools with one platform your team runs.',
      },
      {
        href: '/product',
        label: 'See the GrowthOS platform',
        description: 'Contacts, pipelines, inbox and built-in AI, operated by your team.',
      },
    ],
  },
  closing: {
    heading: 'See the healthcare CRM that does the work.',
    body: 'Thirty minutes. See the software handle sample patient inquiries in your specialty, inside the CRM, not a generic demo.',
    primaryCta: { label: 'Book a Demo', href: '/demo' },
    secondaryCta: { label: AUDIT_CTA, href: AUDIT_URL },
  },
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'healthcare CRM',
    'medical CRM',
    'patient CRM',
    'CRM for clinics',
    'healthcare CRM software',
    'fertility clinic CRM',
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
  const mapSection = <MapStrip map={map} />;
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
