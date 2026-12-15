import type { ReactNode } from "react";
import Link from "next/link";
import { BTN_OUTLINE, BTN_PRIMARY, Eyebrow, SectionHead, WRAP } from "@/components/map/ui";
import CardGrid, { type Card } from "@/components/map/CardGrid";
import LeakMapCTA from "@/components/home/LeakMapCTA";
import BySpecialty from "@/components/specialty/BySpecialty";
import { PERSON, SPECIALTIES, type Specialty } from "@/content/specialty";
import { IOS_APP_STORE_URL } from "@/content/apps";
import { APP_EYEBROW } from "@/content/capabilities";

// /app: GrowthOS for iPhone. Specialty-neutral copy; only the word for the
// person changes. Store wording follows the switches in content/capabilities.

const features = (person: string): Card[] => [
  { title: "Inbox", body: "Every channel in one thread, updating live. Reply yourself or let the AI draft it." },
  { title: "Pipeline", body: `Your full board. Move a ${person} and the stage's automations fire.` },
  {
    title: "Calendar and booking",
    body: "Today's schedule, and booking from inside a conversation with real availability.",
  },
  {
    title: "Clinic calls",
    body: "Call from your clinic number with hold and transfer. Incoming calls ring your phone even when the app is closed.",
  },
  { title: "AI Scribe", body: "Record a visit, a call or a dictation and sign the note on your phone." },
  {
    title: "AI assistant",
    body: "Train it by chatting, answer the questions it could not, and keep its documents current.",
  },
  {
    title: "Ask the agent",
    body: `"What needs my attention?" It reads your real data and shows where the answer came from.`,
  },
  {
    title: "Referral visits",
    body: "Log a visit to a referring practice in one tap. Visits made without a signal send when you are back online.",
  },
];

function MobileAppBody({ specialty }: { specialty: Specialty }) {
  const person = PERSON[specialty].one;
  return (
    <>
      <section aria-labelledby="app-page-title" className="pb-14 pt-10 md:pb-20 md:pt-14">
        <div className={`${WRAP} flex flex-col gap-6`}>
          <Eyebrow>{APP_EYEBROW}</Eyebrow>
          <h1
            id="app-page-title"
            className="max-w-[980px] font-display text-[clamp(34px,4.4vw,60px)] font-semibold leading-[1.04] tracking-[-0.03em] text-teal-deep"
          >
            Your front office in your pocket.
          </h1>
          <p className="max-w-[760px] text-base leading-relaxed text-teal-deep/80 md:text-lg">
            Reply, book, call and move a {person} to the next stage from your phone. The same automations run whether
            you tap on the desktop or in the app.
          </p>
          <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a href={IOS_APP_STORE_URL} target="_blank" rel="noopener" className={`${BTN_PRIMARY} md:text-[17px]`}>
              Get it on the App Store
            </a>
            <Link href="/demo" className={`${BTN_OUTLINE} md:text-[17px]`}>
              Book a demo
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="app-features-title" className="pb-10 md:pb-14">
        <div className={`${WRAP} flex flex-col gap-10`}>
          <SectionHead titleId="app-features-title" title="Everything your front desk does, on your phone." />
          <CardGrid cards={features(person)} cols="lg:grid-cols-4" />
          <p className="text-[13px] text-teal-deep/70">Requires a GrowthOS account. iPhone, iOS 16.4 or later.</p>
        </div>
      </section>
    </>
  );
}

export default function MobileAppView() {
  const variants = Object.fromEntries(
    SPECIALTIES.map(({ key }) => [key, <MobileAppBody key={key} specialty={key} />]),
  ) as Record<Specialty, ReactNode>;
  return (
    <>
      <BySpecialty {...variants} />
      <LeakMapCTA />
    </>
  );
}
