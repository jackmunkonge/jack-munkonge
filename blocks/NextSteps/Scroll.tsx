import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

const button = "label flex min-h-12 items-center justify-center border border-text-primary px-8 transition-colors";

export function NextStepsScroll({ block }: BlockProps<"nextSteps">) {
  return (
    <section className="page-x section-y grid gap-12 border-t border-border-default md:grid-cols-12 md:gap-8">
      <div className="md:col-span-5">
        <RevealLines className="font-serif text-display text-balance wrap-break-word">{block.heading}</RevealLines>
      </div>
      <FadeUp targets="li, [data-actions]" className="md:col-span-6 md:col-start-7">
        {Boolean(block.steps?.length) && (
          <ol>
            {block.steps!.map((step, index) => (
              <li key={step.id ?? index} className="flex gap-6 border-t border-border-default py-5 text-lead wrap-anywhere">
                <span className="label pt-2 text-text-muted">{String(index + 1).padStart(2, "0")}</span>
                {step.text}
              </li>
            ))}
          </ol>
        )}
        {(block.email || block.calendarUrl) && (
          <div data-actions className="mt-8 flex flex-col gap-4 sm:flex-row">
            {block.email && (
              <a href={`mailto:${block.email}`} className={`${button} bg-text-primary text-bg-canvas hover:bg-transparent hover:text-text-primary`}>
                Reply by email
              </a>
            )}
            {block.calendarUrl && (
              <a href={block.calendarUrl} target="_blank" rel="noopener noreferrer" className={`${button} hover:bg-text-primary hover:text-bg-canvas`}>
                Book a time
              </a>
            )}
          </div>
        )}
      </FadeUp>
    </section>
  );
}
