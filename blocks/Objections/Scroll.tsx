import { FadeUp } from "@/components/motion/FadeUp";
import type { BlockProps } from "../types";

export function ObjectionsScroll({ block }: BlockProps<"objections">) {
  return (
    <section className="page-x section-y flex flex-col gap-12 border-t border-border-default">
      <div className="flex flex-col gap-5">
        {block.label && <p className="label text-text-accent">{block.label}</p>}
        <h2 className="font-display text-section text-balance wrap-break-word">{block.heading}</h2>
      </div>
      <FadeUp targets="li">
        <ul className="grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(24rem,1fr))] md:gap-6">
          {block.objections.map((objection, index) => (
            <li key={objection.id ?? index} data-theme="lilac" className="flex flex-col gap-4 bg-bg-surface p-8 text-text-primary">
              <h3 className="font-display text-title wrap-break-word">{objection.quote}</h3>
              <p className="whitespace-pre-line text-text-muted">{objection.answer}</p>
            </li>
          ))}
        </ul>
      </FadeUp>
      {Boolean(block.checks?.length) && (
        <div className="flex flex-col gap-5">
          {block.checksLabel && <p className="label text-text-accent">{block.checksLabel}</p>}
          <FadeUp targets="li">
            <ol className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
              {block.checks!.map((check, index) => (
                <li key={check.id ?? index} data-theme="lilac" className="flex flex-col gap-3 bg-bg-surface p-6 text-text-primary">
                  <p aria-hidden className="label text-text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-display text-title wrap-break-word">{check.title}</h3>
                  {check.text && <p className="whitespace-pre-line text-sm text-text-muted">{check.text}</p>}
                </li>
              ))}
            </ol>
          </FadeUp>
        </div>
      )}
    </section>
  );
}
