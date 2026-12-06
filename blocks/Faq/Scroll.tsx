import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

export function FaqScroll({ block }: BlockProps<"faq">) {
  return (
    <section className="page-x section-y grid gap-12 border-t border-border-default md:grid-cols-12 md:gap-8">
      <div className="flex flex-col gap-4 md:col-span-4">
        {block.label && <p className="label text-text-accent md:sticky md:top-12">{block.label}</p>}
        <RevealLines className="font-display text-section text-balance wrap-break-word">{block.heading}</RevealLines>
      </div>
      <FadeUp targets="div" className="md:col-span-7 md:col-start-6">
        <dl className="border-b border-border-default">
          {block.items.map((item, index) => (
            <div key={item.id ?? index} className="grid gap-3 border-t border-border-default py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-8">
              <dt className="font-display text-subtitle wrap-break-word">{item.question}</dt>
              <dd className="whitespace-pre-line text-text-muted">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </FadeUp>
    </section>
  );
}
