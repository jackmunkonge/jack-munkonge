import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

type Block = BlockProps<"timelineGantt">["block"] | BlockProps<"timelineBands">["block"];

/** Each phase with its weeks. A phase with no start follows the one before it. */
function scheduled(phases: Block["phases"]) {
  let next = 1;
  return phases.map((phase) => {
    const weeks = Math.max(1, phase.weeks);
    const start = Math.max(1, phase.startWeek ?? next);
    next = start + weeks;
    return { phase, start, weeks };
  });
}

function Notes({ notes }: { notes: Block["notes"] }) {
  if (!notes?.length) return null;
  return (
    <FadeUp targets="p" className="grid gap-4 md:grid-cols-3 md:gap-8">
      {notes.map((note, index) => (
        <p key={note.id ?? index} className="border-t border-border-strong pt-4 text-sm">
          {note.text}
        </p>
      ))}
    </FadeUp>
  );
}

/** Bars across the weeks, one row for each phase. */
export function TimelineGanttScroll({ block }: BlockProps<"timelineGantt">) {
  const rows = scheduled(block.phases);
  const total = Math.max(...rows.map((row) => row.start + row.weeks - 1));
  const track = { gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` };
  return (
    <section className="page-x section-y flex flex-col gap-12 border-t border-border-default">
      <RevealLines className="font-display text-section text-balance wrap-break-word">{block.heading}</RevealLines>
      <FadeUp targets="li">
        <ol className="flex flex-col gap-6">
          {rows.map(({ phase, start, weeks }, index) => (
            <li key={phase.id ?? index} className="grid gap-2 md:grid-cols-[14rem_1fr] md:items-center md:gap-6">
              <div>
                <h3 className="font-display text-subtitle wrap-break-word">{phase.name}</h3>
                <p className="label text-text-muted">{phase.duration}</p>
              </div>
              <div aria-hidden className="grid h-10 border-b border-border-default" style={track}>
                <div className="bg-accent" style={{ gridColumn: `${start} / span ${weeks}` }} />
              </div>
            </li>
          ))}
        </ol>
      </FadeUp>
      <Notes notes={block.notes} />
    </section>
  );
}

/** Phases sized by length, rising towards launch, on the accent band. */
export function TimelineBandsScroll({ block }: BlockProps<"timelineBands">) {
  const rows = scheduled(block.phases);
  return (
    <section data-theme="lilac" className="page-x section-y flex flex-col gap-16 bg-bg-canvas">
      <RevealLines className="max-w-[14em] font-display text-headline text-balance wrap-break-word">{block.heading}</RevealLines>
      <FadeUp targets="li">
        <ol className="flex flex-col gap-2 md:flex-row md:items-end">
          {rows.map(({ phase, weeks }, index) => (
            <li
              key={phase.id ?? index}
              style={{ flexGrow: weeks, minHeight: `${7 + index * 2}rem` }}
              className={`flex min-w-0 flex-col justify-end gap-2 p-5 md:basis-0 ${index === rows.length - 1 ? "bg-accent" : "bg-bg-raised"}`}
            >
              <p className="label text-text-accent">{phase.duration}</p>
              <h3 className="font-display text-subtitle wrap-break-word">{phase.name}</h3>
            </li>
          ))}
        </ol>
      </FadeUp>
      <Notes notes={block.notes} />
    </section>
  );
}
