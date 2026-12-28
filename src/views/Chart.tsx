import type { ReactNode } from "react";
import Link from "next/link";
import { BTN_OUTLINE, BTN_PRIMARY, Eyebrow, SectionHead, WRAP } from "@/components/map/ui";
import AddOnTag from "@/components/map/AddOnTag";
import CardGrid, { type Card } from "@/components/map/CardGrid";
import IntegrationsPanel from "@/components/map/IntegrationsPanel";
import LeakMapCTA from "@/components/home/LeakMapCTA";
import BySpecialty from "@/components/specialty/BySpecialty";
import { PERSON, SPECIALTIES, type Specialty } from "@/content/specialty";
import { RECORDS_AI_LIVE } from "@/content/capabilities";
import { AUDIT_CTA_SHORT, AUDIT_URL } from "@/content/audit";

// /chart: the patient record, AI Scribe and team tools. Specialty-neutral copy;
// only the word for the person changes. The medical records AI section renders
// only when RECORDS_AI_LIVE is true.

const RECORD: Card[] = [
  {
    title: "Every conversation",
    body: "Text, WhatsApp, email, web chat, social messages and calls in one thread. Turn on automatic chat summaries and each quiet AI conversation leaves a short recap in Notes, without overwriting staff edits.",
  },
  { title: "Every visit", body: "Appointments, video visits and the notes from each." },
  { title: "Every document", body: "Forms, consents, files and insurance cards." },
  { title: "Every next step", body: "The stage they are in, what they still need and who owns it." },
];

const scribeSteps = (person: string): Card[] => [
  {
    title: "Record",
    body: "Recording keeps going with your screen locked. On a virtual visit, if a microphone drops the visit switches to another, and AI Scribe alerts the clinician if no audio is coming through.",
  },
  { title: "Review", body: `A clinical note in your own template, with a plain-language summary for the ${person}.` },
  { title: "Sign", body: "Edit, sign, or amend later with a reason." },
  { title: "Send", body: "To your EHR, with follow-up tasks suggested for your team." },
];

const recordsAi = (person: string): Card[] => [
  { title: "Upload", body: `Staff upload a file, or the ${person} sends it through a private link.` },
  {
    title: "Read",
    body: "GrowthOS reads every page, flags abnormal results against their reference range, and links each finding to its page.",
  },
  {
    title: "Summarize",
    body: "One button writes a structured summary of the whole record, for a clinician to review before anything is added to the chart.",
  },
];

const team = (person: string, people: string): Card[] => [
  { title: "Tasks and reminders", body: `For yourself or a teammate, on a ${person} or on their own.` },
  {
    title: "Notes and mentions",
    body: `Internal notes the ${person} never sees, with a mention to pull someone in.`,
  },
  { title: "A shared inbox", body: "One unread count for the whole team, if you want it." },
  { title: "Roles", body: `Decide who can see and change what, down to only the ${people} assigned to them.` },
];

function ChartBody({ specialty }: { specialty: Specialty }) {
  const { one: person, many: people } = PERSON[specialty];
  return (
    <>
      <section aria-labelledby="chart-title" className="pb-14 pt-10 md:pb-20 md:pt-14">
        <div className={`${WRAP} flex flex-col gap-6`}>
          <Eyebrow>Patient chart</Eyebrow>
          <h1
            id="chart-title"
            className="max-w-[980px] font-display text-[clamp(34px,4.4vw,60px)] font-semibold leading-[1.04] tracking-[-0.03em] text-teal-deep"
          >
            One {person} record. The paperwork writes itself.
          </h1>
          <p className="max-w-[760px] text-base leading-relaxed text-teal-deep/80 md:text-lg">
            Every text, call, visit, form, document and payment sits on one record your whole team shares. GrowthOS
            writes the visit note, requests the old records and reminds the right person what is due.
          </p>
          <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link href="/demo" className={`${BTN_PRIMARY} md:text-[17px]`}>
              Book a demo
            </Link>
            <Link href={AUDIT_URL} className={`${BTN_OUTLINE} md:text-[17px]`}>
              {AUDIT_CTA_SHORT}
            </Link>
          </div>
        </div>
      </section>

      <section id="record" aria-labelledby="record-title" className="scroll-mt-24 pb-20 md:pb-24">
        <div className={`${WRAP} flex flex-col gap-10`}>
          <SectionHead titleId="record-title" title="Everything in one place." />
          <CardGrid cards={RECORD} cols="lg:grid-cols-4" />
          <p className="max-w-[760px] text-base leading-relaxed text-teal-deep/80 md:text-lg">
            When staff create a {person} field, GrowthOS flags one that already means the same thing.
            Admins can review overlapping fields without changing any data.
          </p>
        </div>
      </section>

      <section id="scribe" aria-labelledby="scribe-title" className="scroll-mt-24 bg-mist py-20 md:py-24">
        <div className={`${WRAP} flex flex-col gap-10`}>
          <SectionHead
            eyebrow={
              <span className="flex items-center gap-3">
                AI Scribe <AddOnTag />
              </span>
            }
            titleId="scribe-title"
            title="The visit note, written while you talk."
            side={`In the room, on a phone call, by dictation or inside a video visit. The ${person} agrees on their own phone before anything is recorded.`}
          />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {scribeSteps(person).map((s, i) => (
              <li key={s.title} className="flex flex-col gap-2.5 rounded-[18px] border border-sand bg-paper p-6">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-deep text-sm font-bold text-paper"
                >
                  {i + 1}
                </span>
                <h3 className="text-[18px] font-bold text-teal-deep">{s.title}</h3>
                <p className="text-[15px] leading-normal text-teal-deep/80">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {RECORDS_AI_LIVE && (
        <section id="records" aria-labelledby="records-title" className="scroll-mt-24 py-20 md:py-24">
          <div className={`${WRAP} flex flex-col gap-10`}>
            <SectionHead titleId="records-title" title="Hundreds of pages of outside records, read for you." />
            <CardGrid cards={recordsAi(person)} />
          </div>
        </section>
      )}

      <section aria-labelledby="old-records-title" className={RECORDS_AI_LIVE ? "pb-20 md:pb-24" : "py-20 md:py-24"}>
        <div className={`${WRAP} flex flex-col gap-5`}>
          <SectionHead titleId="old-records-title" title="Old records, requested and tracked." />
          <p className="max-w-[760px] text-base leading-relaxed text-teal-deep/80 md:text-lg">
            Prior records are requested from earlier providers, signed for on a phone and tracked until they arrive.
          </p>
          <Link href="/chartai" className="self-start text-base font-semibold text-teal underline underline-offset-2">
            How records retrieval works
          </Link>
        </div>
      </section>

      <section id="team" aria-labelledby="team-title" className="scroll-mt-24 border-t border-sand py-20 md:py-24">
        <div className={`${WRAP} flex flex-col gap-10`}>
          <SectionHead titleId="team-title" title="Tools that keep the team in step." />
          <CardGrid cards={team(person, people)} cols="lg:grid-cols-4" />
        </div>
      </section>

      <section aria-label="EHR and practice systems" className="pb-4">
        <div className={`${WRAP} flex flex-col gap-5`}>
          <IntegrationsPanel showCrm={false} />
          <p className="max-w-[760px] text-base leading-relaxed text-teal-deep/80 md:text-lg">
            Where the chart connection supports two-way filing, call notes, visit notes and documents
            land on the {person} record, and provider busy times stay synced with booking calendars.
          </p>
        </div>
      </section>
    </>
  );
}

export default function ChartView() {
  const variants = Object.fromEntries(
    SPECIALTIES.map(({ key }) => [key, <ChartBody key={key} specialty={key} />]),
  ) as Record<Specialty, ReactNode>;
  return (
    <>
      <BySpecialty {...variants} />
      <LeakMapCTA />
    </>
  );
}
