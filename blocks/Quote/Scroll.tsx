import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

/** The one soft lilac band in a proposal. */
export function QuoteScroll({ block }: BlockProps<"quote">) {
  return (
    <section data-theme="lilac" className="page-x section-y bg-bg-canvas">
      <figure className="flex max-w-[15em] flex-col gap-10 text-headline">
        <figcaption className="label text-text-accent">Testimonial</figcaption>
        <blockquote>
          <RevealLines as="p" className="font-display text-headline text-balance whitespace-pre-line wrap-break-word">{`“${block.quote}”`}</RevealLines>
        </blockquote>
        <FadeUp>
          <p className="label text-text-muted">{[block.attribution, block.role].filter(Boolean).join(" — ")}</p>
        </FadeUp>
      </figure>
    </section>
  );
}
