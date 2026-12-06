import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

export function PricingScroll({ block }: BlockProps<"pricing">) {
  return (
    <section className="page-x section-y flex flex-col gap-12 border-t border-border-default">
      <RevealLines className="font-display text-section text-balance wrap-break-word">{block.heading}</RevealLines>
      <FadeUp targets="li">
        <ol className="grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] md:gap-5">
          {block.options.map((option, index) => (
            <li
              key={option.id ?? index}
              data-theme={option.featured ? "lilac" : undefined}
              className={`flex flex-col justify-between gap-12 p-8 md:min-h-[26rem] ${option.featured ? "bg-bg-canvas" : "bg-bg-raised"}`}
            >
              <div className="flex flex-col gap-4">
                <p className="label text-text-accent">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="font-display text-title text-balance wrap-break-word">{option.name}</h3>
                {option.description && <p className="whitespace-pre-line text-text-muted">{option.description}</p>}
              </div>
              <p className="font-display text-section wrap-break-word">{option.price}</p>
            </li>
          ))}
        </ol>
      </FadeUp>
      {block.paymentNote && (
        <p className="max-w-[48em] whitespace-pre-line text-text-muted">
          <span className="label mr-3 text-text-accent">{block.paymentHeading || "How you pay"}</span>
          {block.paymentNote}
        </p>
      )}
    </section>
  );
}
