import Link from "next/link";
import { SectionHead, WRAP } from "@/components/map/ui";

// "How GrowthOS stops the leak": the four things every pipeline stage can do
// by itself, beside an illustrative stage panel. Shared by the home page and
// /automation. No specialty-specific wording, so it reads the same for every
// specialty pack.

const PURPLE_PILL =
  "inline-flex items-center rounded-full bg-[#EFEDFF] px-2.5 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[#4B32B8]";

const moves = (person: string, people: string) => [
  {
    step: "1",
    title: "Act on arrival",
    body: `The moment a ${person} enters a stage, it sends what that stage needs: the consent packet, the invoice, the education video, an insurance check, the record to your EHR.`,
  },
  {
    step: "2",
    title: "Get them Ready",
    body: `Each stage has its own checklist. The AI texts and emails for whatever is missing, a private form collects it, and your team is told who is Ready and who is not.`,
  },
  {
    step: "3",
    title: "Move them on",
    body: `"Move on when" rules advance ${people} by themselves when they book, pay, sign, reply or submit a form, or after a set time. Add conditions so a rule only applies to the right ${people}. Staff can approve each move first, and any move can be undone.`,
  },
  {
    step: "4",
    title: "Chase the stall",
    body: `A ${person} who sits too long gets a follow-up by text, WhatsApp or email on the schedule you set for that stage. Different ${people} in the same stage can get different follow-ups.`,
  },
];

const PANEL_ROWS: { when: string; then: string }[] = [
  { when: "When they enter this stage", then: "Send the consent packet and check insurance" },
  { when: "Before they can move on", then: "Date of birth, insurance verified, forms complete" },
  { when: "Move on when", then: "Consent is signed and the invoice is paid" },
  { when: "If they sit here 3 days", then: "Send a follow-up, then every 4 days" },
];

export default function StageEngine({
  person = "patient",
  people = "patients",
  showLink = true,
}: {
  person?: string;
  people?: string;
  showLink?: boolean;
}) {
  return (
    <section id="stage-engine" aria-labelledby="engine-title" className="scroll-mt-24 bg-mist py-20 md:py-24">
      <div className={`${WRAP} flex flex-col gap-10`}>
        <SectionHead
          eyebrow="How GrowthOS stops the leak"
          titleId="engine-title"
          title={`Every stage of your pipeline works the ${person} forward by itself.`}
          side={`${people.charAt(0).toUpperCase()}${people.slice(1)} leak in the gaps between steps, when the next move depends on someone remembering. In GrowthOS the stage does the remembering. You set the rule once, where the work happens.`}
        />
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {moves(person, people).map((m) => (
              <li key={m.step} className="flex flex-col gap-2.5 rounded-[18px] border border-sand bg-paper p-6">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-deep text-sm font-bold text-paper"
                >
                  {m.step}
                </span>
                <h3 className="text-[20px] font-bold text-teal-deep">{m.title}</h3>
                <p className="text-[15px] leading-relaxed text-teal-deep/80">{m.body}</p>
              </li>
            ))}
          </ol>

          <figure className="flex flex-col gap-3 lg:col-span-5">
            <div className="flex flex-col gap-3 rounded-[22px] border border-sand bg-paper p-5 shadow-card md:p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-teal">Pipeline stage</p>
                <span className={PURPLE_PILL}>4 automations</span>
              </div>
              <p className="font-display text-[24px] font-semibold leading-tight text-teal-deep">Treatment plan sent</p>
              <ul className="flex flex-col gap-2.5">
                {PANEL_ROWS.map((r) => (
                  <li key={r.when} className="flex flex-col gap-1.5 rounded-xl border border-sand p-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[13px] font-bold uppercase tracking-[0.06em] text-teal-deep/70">{r.when}</span>
                      <span className={PURPLE_PILL}>Automated</span>
                    </div>
                    <span className="text-[15px] font-semibold text-teal-deep">{r.then}</span>
                  </li>
                ))}
              </ul>
            </div>
            <figcaption className="text-[13px] text-teal-deep/70">
              Illustrative stage. Your team names the stages and writes the rules.
            </figcaption>
          </figure>
        </div>
        {showLink && (
          <Link href="/automation" className="self-start text-base font-semibold text-teal underline underline-offset-2">
            See how automation works in GrowthOS
          </Link>
        )}
      </div>
    </section>
  );
}
