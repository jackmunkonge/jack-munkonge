import { DrawLine } from "@/components/motion/DrawLine";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

export function TimelineScroll({ block }: BlockProps<"timeline">) {
  return (
    <section className="page-x section-y grid gap-12 border-t border-border-default md:grid-cols-12 md:gap-8">
      <div className="md:col-span-4">
        <RevealLines className="font-display text-section text-balance wrap-break-word md:sticky md:top-12">{block.heading}</RevealLines>
      </div>
      <DrawLine className="md:col-span-7 md:col-start-6">
        <ol className="grid gap-16 py-1 pl-8 md:gap-28 md:pl-14">
          {block.phases.map((phase, index) => (
            <li key={phase.id ?? index} className="relative flex flex-col gap-3 pb-2">
              {/* Sits on the line, so it is positioned against the padding the list leaves for it. */}
              <span aria-hidden className="absolute top-1 -left-[calc(2rem+4.5px)] size-[9px] bg-accent md:-left-[calc(3.5rem+4.5px)]" />
              <p className="label text-text-muted">{phase.duration}</p>
              <h3 className="font-display text-title wrap-break-word">{phase.name}</h3>
              {phase.description && <p className="max-w-prose whitespace-pre-line text-text-muted">{phase.description}</p>}
            </li>
          ))}
        </ol>
      </DrawLine>
    </section>
  );
}
