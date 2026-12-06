import { PinSection } from "@/components/motion/PinSection";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

export function ApproachScroll({ block }: BlockProps<"approach">) {
  return (
    <section className="border-t border-border-default">
      <PinSection className="page-x section-y flex flex-col gap-12 data-pinned:min-h-svh data-pinned:justify-center data-pinned:py-12 md:gap-18">
        <RevealLines className="font-display text-section text-balance wrap-break-word">{block.heading}</RevealLines>
        <ol data-track className="grid gap-12 group-data-pinned:flex group-data-pinned:gap-8 md:grid-cols-3 md:gap-(--gutter)">
          {block.steps.map((step, index) => (
            <li key={step.id ?? index} className="flex flex-col gap-3.5 border-t border-border-strong pt-6 group-data-pinned:w-[38vw] group-data-pinned:shrink-0">
              <p className="font-display text-index text-text-accent">No. {String(index + 1).padStart(2, "0")}</p>
              <h3 className="font-display text-subtitle wrap-break-word">{step.title}</h3>
              {step.description && <p className="max-w-prose whitespace-pre-line text-text-muted">{step.description}</p>}
            </li>
          ))}
        </ol>
      </PinSection>
    </section>
  );
}
