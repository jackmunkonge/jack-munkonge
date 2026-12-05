import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

export function QuoteScroll({ block }: BlockProps<"quote">) {
  return (
    <section className="page-x section-y border-t border-border-default">
      <figure className="mx-auto max-w-5xl text-center">
        <blockquote>
          <RevealLines as="p" className="font-serif text-title text-balance whitespace-pre-line wrap-break-word italic">{`“${block.quote}”`}</RevealLines>
        </blockquote>
        <FadeUp className="mt-10">
          <figcaption className="label text-text-muted">{[block.attribution, block.role].filter(Boolean).join(" · ")}</figcaption>
        </FadeUp>
      </figure>
    </section>
  );
}
