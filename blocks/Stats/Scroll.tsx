import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

const sourcesOf = (text?: string | null) => text && <p className="label whitespace-pre-line text-text-muted">{text}</p>;

/** The takeaway on the left, the figures as ruled rows on the right. */
export function StatsSplitScroll({ block }: BlockProps<"statsSplit">) {
  const sources = sourcesOf(block.sources);
  return (
    <section className="page-x section-y grid gap-12 border-t border-border-default md:grid-cols-12 md:gap-8">
      <div className="flex flex-col gap-8 md:col-span-5">
        <p className="label text-text-accent">{block.heading}</p>
        {block.takeaway && <RevealLines className="font-display text-section text-balance wrap-break-word">{block.takeaway}</RevealLines>}
        {sources}
      </div>
      <FadeUp targets="li" className="md:col-span-6 md:col-start-7">
        <ul className="border-b border-border-default">
          {block.stats.map((stat, index) => (
            <li key={stat.id ?? index} className="grid gap-4 border-t border-border-default py-7 md:grid-cols-[minmax(0,10rem)_1fr] md:items-center md:gap-8">
              <p className="font-display text-section">{stat.figure}</p>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-subtitle">{stat.label}</h3>
                {stat.text && <p className="text-sm text-text-muted">{stat.text}</p>}
              </div>
            </li>
          ))}
        </ul>
      </FadeUp>
    </section>
  );
}

/** A worked example as the headline, the figures as cards beneath, on the accent band. */
export function StatsSumScroll({ block }: BlockProps<"statsSum">) {
  const sources = sourcesOf(block.sources);
  return (
    <section data-theme="lilac" className="page-x section-y flex flex-col gap-16 bg-bg-canvas">
      <div className="flex flex-col gap-5">
        <p className="label text-text-accent">{block.heading}</p>
        {block.lead && <RevealLines className="font-display text-headline text-balance wrap-break-word">{block.lead}</RevealLines>}
        {block.leadNote && <p className="font-display text-title text-text-accent">{block.leadNote}</p>}
      </div>
      <FadeUp targets="li">
        <ul className="grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] md:gap-6">
          {block.stats.map((stat, index) => (
            <li key={stat.id ?? index} className="flex flex-col gap-3 bg-bg-surface p-7">
              <p className="font-display text-title">{stat.figure}</p>
              <p className="label text-text-accent">{stat.label}</p>
              {stat.text && <p className="text-sm text-text-muted">{stat.text}</p>}
            </li>
          ))}
        </ul>
      </FadeUp>
      {block.takeaway && <p className="font-display text-subtitle">{block.takeaway}</p>}
      {sources}
    </section>
  );
}

/** The figures side by side under a heading. */
export function StatsRowScroll({ block }: BlockProps<"statsRow">) {
  const sources = sourcesOf(block.sources);
  return (
    <section className="page-x section-y flex flex-col gap-16 border-t border-border-default">
      <RevealLines className="font-display text-section text-balance wrap-break-word">{block.heading}</RevealLines>
      <FadeUp targets="li">
        <ul className="grid gap-12 md:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] md:gap-(--gutter)">
          {block.stats.map((stat, index) => (
            <li key={stat.id ?? index} className="flex flex-col gap-3 border-t border-border-strong pt-6">
              <p className="font-display text-headline">{stat.figure}</p>
              <p className="label text-text-accent">{stat.label}</p>
              {stat.text && <p className="max-w-prose text-text-muted">{stat.text}</p>}
            </li>
          ))}
        </ul>
      </FadeUp>
      {(block.takeaway || sources) && (
        <div className="flex flex-col gap-4">
          {block.takeaway && <p className="font-display text-title text-balance">{block.takeaway}</p>}
          {sources}
        </div>
      )}
    </section>
  );
}
