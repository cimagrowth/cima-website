import type { ReactNode } from "react";
import Link from "next/link";
import { BTN_OUTLINE, BTN_PRIMARY, Eyebrow, SectionHead, WRAP } from "@/components/map/ui";
import AddOnTag from "@/components/map/AddOnTag";
import CardGrid, { type Card } from "@/components/map/CardGrid";
import LeakMapCTA from "@/components/home/LeakMapCTA";
import BySpecialty from "@/components/specialty/BySpecialty";
import { PERSON, SPECIALTIES, type Specialty } from "@/content/specialty";
import { AUDIT_CTA_SHORT, AUDIT_URL } from "@/content/audit";

// /insurance: Insurance and Payments. Specialty-neutral copy; only the word
// for the person changes, so the page reads the same for every specialty.

const collect = (person: string): Card[] => [
  { title: "A private link", body: `The ${person} gets a secure link by text or email and enters their plan in a minute.` },
  { title: "A photo of the card", body: "Front and back, from their phone camera, saved on their record." },
  {
    title: "The AI asks for what is missing",
    body: "If a member ID or date of birth is not there, GrowthOS asks for it and writes the answer onto the record.",
  },
];

const inStages = (person: string): Card[] => [
  {
    title: "On arrival",
    body: `A stage can run the check and send the insurance link the moment a ${person} enters it.`,
  },
  {
    title: "Before they move in",
    body: `A stage can hold a ${person} at the door until insurance is verified, while the AI collects what is missing.`,
  },
  { title: "Move on when", body: `"Insurance is verified" can move a ${person} to the next stage by itself.` },
];

const money = (person: string): Card[] => [
  { title: "Estimates", body: `What the ${person} will owe, from your own price list.` },
  {
    title: "Payments",
    body: `A pay link when you want one. Paying online is always optional for the ${person}.`,
  },
  { title: "Claims", body: "Sent electronically and tracked, with an alert when one is rejected." },
  { title: "Insurance payments", body: "Recorded against the claim they belong to." },
  {
    title: "Denials and appeals",
    body: "Each denial gets a follow-up and a drafted appeal letter for your team to review.",
  },
  { title: "Revenue report", body: "What was charged, collected and still open." },
];

function InsuranceBody({ specialty }: { specialty: Specialty }) {
  const person = PERSON[specialty].one;
  return (
    <>
      <section aria-labelledby="insurance-title" className="pb-14 pt-10 md:pb-20 md:pt-14">
        <div className={`${WRAP} flex flex-col gap-6`}>
          <div className="flex items-center gap-3">
            <Eyebrow>Insurance and Payments</Eyebrow>
            <AddOnTag />
          </div>
          <h1
            id="insurance-title"
            className="max-w-[980px] font-display text-[clamp(34px,4.4vw,60px)] font-semibold leading-[1.04] tracking-[-0.03em] text-teal-deep"
          >
            Insurance verified before the consult. Not chased after it.
          </h1>
          <p className="max-w-[760px] text-base leading-relaxed text-teal-deep/80 md:text-lg">
            GrowthOS collects each {person}&apos;s insurance, checks coverage with the payer and tells your team what
            it found, before anyone picks up a phone. Then it keeps going: estimates, payments, claims and denials,
            each one a switch you turn on when you are ready.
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

      <section aria-labelledby="collect-title" className="pb-20 md:pb-24">
        <div className={`${WRAP} flex flex-col gap-10`}>
          <SectionHead
            titleId="collect-title"
            title="Collect it without a phone call."
            side={`Every clinic starts with standard primary and secondary insurance fields on the ${person} record, so intake form answers and card photos flow straight into Insurance and Payments.`}
          />
          <CardGrid cards={collect(person)} />
        </div>
      </section>

      <section aria-labelledby="coverage-title" className="bg-mist py-20 md:py-24">
        <div className={`${WRAP} flex flex-col gap-6`}>
          <SectionHead
            titleId="coverage-title"
            title="Check coverage in seconds."
            side="Coverage is checked electronically with the payer. Your team sees whether the plan is active and what it says, and services that need prior approval are flagged."
          />
          <p className="text-[13px] text-teal-deep/70">
            Coverage information comes from the payer and is not a guarantee of payment.
          </p>
        </div>
      </section>

      <section aria-labelledby="stages-title" className="py-20 md:py-24">
        <div className={`${WRAP} flex flex-col gap-10`}>
          <SectionHead titleId="stages-title" title="Built into every pipeline stage." />
          <CardGrid cards={inStages(person)} />
          <Link href="/automation" className="self-start text-base font-semibold text-teal underline underline-offset-2">
            See how automation works
          </Link>
        </div>
      </section>

      <section aria-labelledby="money-title" className="bg-teal-deep py-20 text-paper md:py-24">
        <div className={`${WRAP} flex flex-col gap-10`}>
          <SectionHead dark titleId="money-title" title="Then the rest of the money, one switch at a time." />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {money(person).map((c) => (
              <li key={c.title} className="flex flex-col gap-2 rounded-2xl bg-white/10 p-6">
                <h3 className="text-[18px] font-bold text-paper">{c.title}</h3>
                <p className="text-[15px] leading-normal text-paper/85">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pt-16 md:pt-20">
        <p className={`${WRAP} font-display text-[clamp(22px,2.6vw,30px)] font-semibold text-teal-deep`}>
          Every part is off until you turn it on.
        </p>
      </section>
    </>
  );
}

export default function InsuranceView() {
  const variants = Object.fromEntries(
    SPECIALTIES.map(({ key }) => [key, <InsuranceBody key={key} specialty={key} />]),
  ) as Record<Specialty, ReactNode>;
  return (
    <>
      <BySpecialty {...variants} />
      <LeakMapCTA />
    </>
  );
}
