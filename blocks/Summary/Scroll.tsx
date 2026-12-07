import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import { NumberedColumns } from "@/components/proposal/NumberedColumns";
import type { BlockProps } from "../types";

const section = "page-x section-y flex flex-col gap-16 border-t border-border-default";

/** A ruled row for each point, the label beside a large sentence. */
export function SummaryListScroll({ block }: BlockProps<"summaryList">) {
  return (
    <section className={section}>
      <RevealLines className="font-display text-section text-balance wrap-break-word">{block.heading}</RevealLines>
      <FadeUp targets="li">
        <ul className="border-b border-border-default">
          {block.items.map((item, index) => (
            <li key={item.id ?? index} className="grid gap-3 border-t border-border-default py-8 md:grid-cols-12 md:gap-8">
              <p className="label text-[1.125rem] text-text-accent md:col-span-3 md:pt-2">{item.label}</p>
              <p className="font-display text-title wrap-break-word whitespace-pre-line md:col-span-9">{item.text}</p>
            </li>
          ))}
        </ul>
      </FadeUp>
    </section>
  );
}

/** The same points numbered and side by side. */
export function SummaryColumnsScroll({ block }: BlockProps<"summaryColumns">) {
  return (
    <section className={section}>
      <RevealLines className="font-display text-section text-balance wrap-break-word">{block.heading}</RevealLines>
      <NumberedColumns items={block.items.map((item) => ({ id: item.id, title: item.label, text: item.text }))} />
    </section>
  );
}
