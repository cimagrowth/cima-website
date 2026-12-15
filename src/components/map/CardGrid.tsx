import type { ReactNode } from "react";
import AddOnTag from "@/components/map/AddOnTag";

export type Card = { title: string; body: ReactNode; addOn?: boolean };

/** Plain title-and-body cards on the paper background, as on /automation. */
export default function CardGrid({ cards, cols = "lg:grid-cols-3" }: { cards: Card[]; cols?: string }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${cols}`}>
      {cards.map((c) => (
        <li key={c.title} className="flex flex-col gap-2 rounded-2xl border border-sand bg-paper p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-[18px] font-bold text-teal-deep">{c.title}</h3>
            {c.addOn && <AddOnTag />}
          </div>
          <p className="text-[15px] leading-normal text-teal-deep/80">{c.body}</p>
        </li>
      ))}
    </ul>
  );
}
