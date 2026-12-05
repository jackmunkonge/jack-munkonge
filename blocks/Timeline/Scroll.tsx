import { DrawLine } from "@/components/motion/DrawLine";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

export function TimelineScroll({ block }: BlockProps<"timeline">) {
  return (
    <section className="page-x section-y grid gap-12 border-t border-border-default md:grid-cols-12 md:gap-8">
      <div className="md:col-span-4">
        <RevealLines className="font-serif text-title text-balance wrap-break-word md:sticky md:top-12">{block.heading}</RevealLines>
      </div>
      <DrawLine className="md:col-span-7 md:col-start-6">
        <ol className="grid gap-16 py-2 pl-8 md:gap-28 md:pl-14">
          {block.phases.map((phase, index) => (
            <li key={phase.id ?? index}>
              <p className="label text-text-muted">{phase.duration}</p>
              <h3 className="mt-3 font-serif text-title wrap-break-word">{phase.name}</h3>
              {phase.description && <p className="mt-4 max-w-prose whitespace-pre-line">{phase.description}</p>}
            </li>
          ))}
        </ol>
      </DrawLine>
    </section>
  );
}
