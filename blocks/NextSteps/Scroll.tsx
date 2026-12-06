import { Icon } from "@/components/Icon";
import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

export function NextStepsScroll({ block }: BlockProps<"nextSteps">) {
  return (
    <section className="page-x section-y grid gap-12 bg-bg-surface md:grid-cols-12 md:gap-8">
      <div className="flex flex-col gap-4 md:col-span-4">
        <RevealLines className="font-display text-section text-balance wrap-break-word">{block.heading}</RevealLines>
        <p className="text-text-muted">Reply when you are ready. Nothing starts until the scope is agreed.</p>
      </div>
      <FadeUp targets="li, [data-actions]" className="flex flex-col gap-12 md:col-span-7 md:col-start-6">
        {Boolean(block.steps?.length) && (
          <ol className="border-b border-border-default">
            {block.steps!.map((step, index) => (
              <li key={step.id ?? index} className="flex items-center gap-8 border-t border-border-default py-5.5">
                <span className="shrink-0 whitespace-nowrap font-display text-index text-text-accent">{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0 font-display text-subtitle wrap-anywhere">{step.text}</span>
              </li>
            ))}
          </ol>
        )}
        {block.message && <p data-actions className="max-w-prose whitespace-pre-line text-lead">{block.message}</p>}
        {(block.email || block.calendarUrl) && (
          <div data-actions className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
            {block.email && (
              <a href={`mailto:${block.email}`} className="btn btn-primary">
                Reply by email <Icon name="arrow-right" />
              </a>
            )}
            {block.calendarUrl && (
              <a href={block.calendarUrl} target="_blank" rel="noopener noreferrer" className="btn btn-link">
                Book a time <Icon name="arrow-right" />
              </a>
            )}
          </div>
        )}
      </FadeUp>
    </section>
  );
}
