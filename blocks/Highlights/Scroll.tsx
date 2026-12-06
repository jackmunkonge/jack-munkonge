import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

export function HighlightsScroll({ block }: BlockProps<"highlights">) {
  return (
    <section data-theme="lilac" className="page-x section-y flex flex-col items-center gap-14 bg-bg-canvas text-center">
      {block.label && <p className="label text-text-accent">{block.label}</p>}
      <RevealLines className="max-w-[14em] font-display text-headline text-balance wrap-break-word">{block.headline}</RevealLines>
      {Boolean(block.cards?.length) && (
        <FadeUp targets="li" className="w-full max-w-4xl">
          <ul className="grid gap-4 text-left md:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] md:gap-6">
            {block.cards!.map((card, index) => (
              <li key={card.id ?? index} className="flex flex-col gap-3 bg-bg-surface p-8">
                <p className="label text-text-accent">{card.label}</p>
                <p className="font-display text-title wrap-break-word">{card.figure}</p>
                {card.text && <p className="whitespace-pre-line text-sm text-text-muted">{card.text}</p>}
              </li>
            ))}
          </ul>
        </FadeUp>
      )}
    </section>
  );
}
