import { PinSection } from "@/components/motion/PinSection";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

export function ApproachScroll({ block }: BlockProps<"approach">) {
  return (
    <section className="border-t border-border-default">
      <PinSection className="page-x section-y flex flex-col gap-12 data-pinned:min-h-svh data-pinned:justify-center data-pinned:py-12">
        <RevealLines className="font-serif text-title text-balance wrap-break-word">{block.heading}</RevealLines>
        <ol data-track className="grid gap-12 group-data-pinned:flex group-data-pinned:gap-8 md:grid-cols-2 md:gap-8">
          {block.steps.map((step, index) => (
            <li key={step.id ?? index} className="border-t border-border-strong pt-5 group-data-pinned:w-[38vw] group-data-pinned:shrink-0">
              <p className="font-serif text-display text-text-muted">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-6 font-serif text-title wrap-break-word">{step.title}</h3>
              {step.description && <p className="mt-4 max-w-prose whitespace-pre-line">{step.description}</p>}
            </li>
          ))}
        </ol>
      </PinSection>
    </section>
  );
}
