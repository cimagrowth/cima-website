import type { ReactNode } from "react";
import Link from "next/link";
import { BTN_OUTLINE, BTN_PRIMARY, Eyebrow, H2, SectionHead, WRAP } from "@/components/map/ui";
import StageEngine from "@/components/home/StageEngine";
import LeakMapCTA from "@/components/home/LeakMapCTA";
import BySpecialty from "@/components/specialty/BySpecialty";
import { PERSON, SPECIALTIES, type Specialty } from "@/content/specialty";
import { AUDIT_CTA_SHORT, AUDIT_URL } from "@/content/audit";

// /automation: how automation works in GrowthOS. Specialty-neutral copy; only
// the word for the person changes, so the page reads the same for every specialty.

const places = (who: string) => [
  {
    title: "On the form",
    body: "What happens when it is submitted: which pipeline and stage, who owns the lead, which follow-up starts, whether a payment is taken.",
  },
  {
    title: "On the pipeline stage",
    body: `What the stage sends on arrival, what a ${who} needs before leaving, what moves them on, and when to follow up if they stall.`,
  },
  {
    title: "On the calendar",
    body: `What a booking does: confirmations and reminders, the forms and consents that go out, and the stage the ${who} moves to.`,
  },
  {
    title: "By telling the AI",
    body: "Plain-language instructions for the AI front desk: what to ask, when to book, when to hand over to a person.",
  },
];

const triggers = (who: string) => [
  "A form is submitted",
  "A tag is added or removed",
  "A field changes or equals a value",
  "An appointment is booked, attended, missed or cancelled",
  "An invoice is paid",
  "A consent is signed",
  `The ${who} replies`,
  "An owner is assigned",
  `The ${who} is Ready`,
  "Insurance is verified",
  `The ${who} opts out`,
  "Days in the stage, or no activity",
  "Days before or after an appointment",
  "A date is reached",
];

const controls = (who: string, many: string) => [
  {
    title: "Ask staff first",
    body: "Any rule can suggest the move and wait for a person to approve or decline it.",
  },
  {
    title: "Undo any move",
    body: `Every automatic move is recorded on the ${who} and can be reversed.`,
  },
  {
    title: "Forward only, unless you say so",
    body: `Rules move ${many} forward by default, and a new rule applies from now on, with a preview of who it would affect.`,
  },
  {
    title: "One map of everything",
    body: "The Automations page lists every rule in your clinic as a plain WHEN and THEN sentence, shows them on a map, and puts conflicts first.",
  },
];

function AutomationBody({ specialty }: { specialty: Specialty }) {
  const who = PERSON[specialty].one;
  const many = PERSON[specialty].many;
  return (
    <>
      <section aria-labelledby="automation-title" className="pb-14 pt-10 md:pb-20 md:pt-14">
        <div className={`${WRAP} flex flex-col gap-6`}>
          <Eyebrow>Automation</Eyebrow>
          <h1
            id="automation-title"
            className="max-w-[980px] font-display text-[clamp(34px,4.4vw,60px)] font-semibold leading-[1.04] tracking-[-0.03em] text-teal-deep"
          >
            Automate where the work happens, not in a flowchart nobody maintains.
          </h1>
          <p className="max-w-[760px] text-base leading-relaxed text-teal-deep/80 md:text-lg">
            Most CRMs put automation in a separate builder that one person understands. In GrowthOS the rule lives
            on the thing it belongs to: the form, the stage, the calendar. Anyone on your team can open a stage and
            read exactly what it does.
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

      <section aria-labelledby="places-title" className="pb-20 md:pb-24">
        <div className={`${WRAP} flex flex-col gap-10`}>
          <SectionHead
            titleId="places-title"
            title="Four places to set a rule. Each one is where you would look for it."
            side="A purple Automated label marks every place a rule is running, so nothing happens that your team cannot find."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {places(who).map((p) => (
              <li key={p.title} className="flex flex-col gap-2 rounded-2xl border border-sand bg-paper p-6">
                <h3 className="text-[18px] font-bold text-teal-deep">{p.title}</h3>
                <p className="text-[15px] leading-normal text-teal-deep/80">{p.body}</p>
              </li>
            ))}
          </ul>
          <p className="max-w-[760px] text-base leading-relaxed text-teal-deep/80 md:text-lg">
            Every rule can carry conditions, so it applies to the right {many}, the right team or the right location.
            Stage reminders can use a different text and branded email for each follow-up day, with recipient
            controls, and queued messages cancel the moment reminders are switched off. Reactivation campaigns
            can hold weekend sends and skip {many} already active in another sequence.
          </p>
        </div>
      </section>

      <StageEngine showLink={false} person={who} people={many} />

      <section aria-labelledby="triggers-title" className="py-20 md:py-24">
        <div className={`${WRAP} grid gap-10 lg:grid-cols-12`}>
          <div className="flex flex-col gap-4 lg:col-span-5">
            <Eyebrow>Move on when</Eyebrow>
            <H2 id="triggers-title" className="text-teal-deep">
              Almost anything can move a {who} to the next stage.
            </H2>
            <p className="text-base leading-relaxed text-teal-deep/80 md:text-lg">
              Pick the trigger, add conditions if you need them, and choose the stage. A rule can cover one stage or
              the whole pipeline, and it can wait until the {who} is Ready.
            </p>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2 lg:col-span-7">
            {triggers(who).map((t) => (
              <li key={t} className="rounded-xl border border-sand bg-paper px-4 py-3 text-[15px] font-semibold text-teal-deep">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="control-title" className="bg-teal-deep py-20 text-paper md:py-24">
        <div className={`${WRAP} flex flex-col gap-10`}>
          <SectionHead
            dark
            titleId="control-title"
            title="Your team stays in control."
            side="Automation that surprises people gets switched off. Every rule here can be read, previewed, approved and undone."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {controls(who, many).map((c) => (
              <li key={c.title} className="flex flex-col gap-2 rounded-2xl bg-white/10 p-6">
                <h3 className="text-[18px] font-bold text-paper">{c.title}</h3>
                <p className="text-[15px] leading-normal text-paper/85">{c.body}</p>
              </li>
            ))}
          </ul>
          <Link href="/map" className="self-start text-base font-semibold text-paper underline underline-offset-2">
            See what runs at each of the nine stages on the GrowthOS Map
          </Link>
        </div>
      </section>

      <LeakMapCTA />
    </>
  );
}

export default function AutomationView() {
  const variants = Object.fromEntries(
    SPECIALTIES.map(({ key }) => [key, <AutomationBody key={key} specialty={key} />]),
  ) as Record<Specialty, ReactNode>;
  return <BySpecialty {...variants} />;
}
