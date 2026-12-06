import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

export function ProblemScroll({ block }: BlockProps<"problem">) {
  return (
    <section data-theme="lilac" className="page-x section-y flex flex-col gap-20 bg-bg-canvas">
      <figure className="flex flex-col gap-8">
        <blockquote>
          <RevealLines as="p" className="max-w-[15em] font-display text-headline text-balance whitespace-pre-line wrap-break-word">{`“${block.quote}”`}</RevealLines>
        </blockquote>
        {block.attribution && <figcaption className="label text-text-accent">{block.attribution}</figcaption>}
      </figure>
      {Boolean(block.points?.length) && (
        <FadeUp targets="li">
          <ul className="grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] md:gap-6">
            {block.points!.map((point, index) => (
              <li key={point.id ?? index} className="flex flex-col gap-4 bg-bg-raised p-8">
                <p className="label text-text-accent">No. {String(index + 1).padStart(2, "0")}</p>
                <h3 className="font-display text-subtitle wrap-break-word">{point.title}</h3>
                {point.text && <p className="whitespace-pre-line text-text-muted">{point.text}</p>}
              </li>
            ))}
          </ul>
        </FadeUp>
      )}
    </section>
  );
}
