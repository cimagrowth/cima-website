import { WRAP } from "@/components/map/ui";
import { HOME_COPY, type HomeCopy } from "@/content/home-specialty";
import { formatConversations, formatFirstReplyShort, type PlatformStats } from "@/lib/growthos-map";
import { LIVE_SOURCES, SITE_SHORT, SITE_STATS } from "@/lib/site-stats";

/**
 * The home stat bar. Clinics and the 120 to 32 figure are fixed values from
 * lib/site-stats.ts; conversations and first reply are live from
 * getPlatformStats(). The sources sit directly under it.
 */
export default function PlatformProof({
  stats,
  copy = HOME_COPY.fertility.proof,
}: {
  stats: PlatformStats;
  copy?: HomeCopy["proof"];
}) {
  const firstReply = formatFirstReplyShort(stats);
  const figures = [
    ...(copy.paidTreatment
      ? [
          {
            value: SITE_STATS.daysToPaidTreatment.value,
            label: "Average time from first contact to treatment sold, across the network",
          },
        ]
      : []),
    // With no live value the number is dropped: "Seconds", never a stale figure.
    firstReply
      ? { value: firstReply, label: copy.reply }
      : { value: "Seconds", label: copy.reply.replace(/^Median first reply/, "First reply") },
    { value: SITE_SHORT.clinics, label: copy.clinics },
    { value: formatConversations(stats.patient_conversations), label: copy.conversations },
  ];
  return (
    <section id="platform" aria-label="GrowthOS platform figures" className={WRAP}>
      <dl
        className={`grid grid-cols-2 gap-x-6 gap-y-8 rounded-[20px] border border-sand bg-paper px-6 py-8 md:px-10 lg:gap-8 ${
          figures.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
        }`}
      >
        {figures.map((f) => (
          <div key={f.label} className="flex flex-col-reverse justify-end gap-1.5">
            <dt className="text-[15px] leading-snug text-teal-deep/80">{f.label}</dt>
            <dd className="font-display text-[clamp(32px,3.6vw,44px)] font-semibold text-teal">{f.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs text-teal-deep/75">
        {LIVE_SOURCES.conversations}
        {firstReply && " First reply measured on text, WhatsApp, web chat and social messages."}
        {copy.paidTreatment &&
          " Across the network, average days from first contact to treatment sold. The source clinic is not named."}
      </p>
    </section>
  );
}
