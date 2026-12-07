import Link from "next/link";
import { SectionHead, WRAP } from "@/components/map/ui";
import { IOS_APP_STORE_URL } from "@/content/apps";

// "One record, every tool your team uses" and the iPhone app band. Home page only.

const tools = (person: string) => [
  {
    title: "AI Scribe",
    tag: "Add-on",
    body: `Visit notes written in your template while you talk to the ${person}: in the room, on a call or in a video visit. The ${person} agrees on their own phone first.`,
    href: "/demo",
  },
  {
    title: "Clinic phone line",
    body: `Call from your clinic number in the browser or the app, route and transfer calls, and find the call notes on the ${person}'s record.`,
    href: "/map/first-response",
  },
  {
    title: "Virtual Visits",
    tag: "Add-on",
    body: "Video consults inside the same record, with a link for a partner or guest.",
    href: "/map/book-and-show-up",
  },
  {
    title: "Insurance and Payments",
    tag: "Add-on",
    body: `Insurance collected from the ${person} and coverage checked with the payer before the consult.`,
    href: "/map/consult-to-commitment",
  },
  {
    title: "Records retrieval",
    body: "Prior records requested, signed for on a phone and tracked until they arrive.",
    href: "/chartai",
  },
  {
    title: "Tasks, notes and mentions",
    body: `Reminders for yourself or a teammate, internal notes and one shared inbox, all on the ${person}.`,
    href: "/product#features",
  },
];

const APP_POINTS = [
  "Every conversation on every channel, with the AI drafting replies",
  "Your pipeline and calendar, with real availability",
  "Clinic calls with hold and transfer, even when the app is closed",
  "AI Scribe for visits, calls and dictation",
];

export default function OneRecord({ person = "patient" }: { person?: string }) {
  return (
    <>
      <section aria-labelledby="record-title" className="pb-10 pt-20 md:pt-24">
        <div className={`${WRAP} flex flex-col gap-10`}>
          <SectionHead
            titleId="record-title"
            title={`One ${person} record. Every tool your team uses.`}
            side="The conversation, the call, the visit, the paperwork and the payment sit on the same record, so nobody re-types anything or hunts through five systems."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools(person).map((t) => (
              <li key={t.title}>
                <Link
                  href={t.href}
                  className="flex h-full flex-col gap-2 rounded-2xl border border-sand bg-paper p-6 transition-colors hover:border-teal/50"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[17px] font-bold text-teal-deep">{t.title}</h3>
                    {t.tag && (
                      <span className="rounded-full bg-mist px-2.5 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-teal">
                        {t.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-[15px] leading-normal text-teal-deep/80">{t.body}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="app-title" className="pb-10 pt-10 md:pt-14">
        <div className={WRAP}>
          <div className="grid gap-8 rounded-[26px] bg-teal-deep p-6 text-paper md:p-12 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="flex flex-col gap-4 lg:col-span-6">
              <p className="text-sm font-bold uppercase tracking-[0.1em] text-clay-soft">GrowthOS for iPhone</p>
              <h2
                id="app-title"
                className="font-display text-[clamp(28px,3.6vw,44px)] font-semibold leading-[1.1] tracking-[-0.025em] text-paper"
              >
                Your front office in your pocket.
              </h2>
              <p className="text-[17px] leading-relaxed text-paper/85">
                Reply, book, call and move a {person} to the next stage from your phone. The same automations run
                whether you tap on the desktop or the app.
              </p>
              <a
                href={IOS_APP_STORE_URL}
                target="_blank"
                rel="noopener"
                className="mt-1 self-start text-base font-semibold text-paper underline underline-offset-2"
              >
                GrowthOS by Cima on the App Store
              </a>
            </div>
            <ul className="flex flex-col gap-3 lg:col-span-6">
              {APP_POINTS.map((p) => (
                <li key={p} className="rounded-[14px] bg-white/10 px-5 py-4 text-[16px] font-semibold">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
