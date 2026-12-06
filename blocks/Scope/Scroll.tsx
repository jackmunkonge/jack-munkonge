import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

export function ScopeScroll({ block }: BlockProps<"scope">) {
  return (
    <section data-theme="lilac" className="page-x section-y grid gap-14 bg-bg-canvas md:grid-cols-12 md:gap-(--gutter)">
      <div className="flex flex-col gap-6 md:col-span-5">
        {block.label && <p className="label text-text-accent">{block.label}</p>}
        <RevealLines className="font-display text-section text-balance wrap-break-word">{block.heading}</RevealLines>
        {block.note && <p className="text-lead text-text-muted">{block.note}</p>}
        {Boolean(block.included?.length) && (
          <div className="flex flex-col gap-3">
            <p className="label text-text-muted">{block.includedLabel || "Included"}</p>
            <ul className="border-b border-border-default text-sm">
              {block.included!.map((item, index) => (
                <li key={item.id ?? index} className="border-t border-border-default py-2.5">
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-4 md:col-span-6 md:col-start-7 md:justify-center">
        {block.safeguardsLabel && <p className="label text-text-muted">{block.safeguardsLabel}</p>}
        <FadeUp targets="li">
          <ol className="flex flex-col gap-4">
            {block.safeguards.map((item, index) => (
              <li key={item.id ?? index} className="flex items-center gap-6 bg-bg-raised p-6 md:gap-8 md:p-7">
                <span className="font-display text-title text-text-accent">{String(index + 1).padStart(2, "0")}</span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-subtitle wrap-break-word">{item.title}</h3>
                  {item.text && <p className="text-sm text-text-muted">{item.text}</p>}
                </div>
              </li>
            ))}
          </ol>
        </FadeUp>
      </div>
    </section>
  );
}
