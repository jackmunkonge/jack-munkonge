import { FadeUp } from "@/components/motion/FadeUp";
import { Picture } from "@/components/site/Picture";
import type { BlockProps } from "../types";

export function OfferScroll({ block }: BlockProps<"offer">) {
  const image = typeof block.image === "object" ? block.image : null;
  return (
    <section data-theme="lilac" className="page-x section-y grid gap-10 bg-bg-canvas md:grid-cols-12 md:items-stretch md:gap-(--gutter)">
      {image && (
        <div className="aspect-4/5 overflow-hidden md:col-span-5 md:aspect-auto">
          <Picture media={image} sizes="(min-width: 768px) 40vw, 100vw" className="size-full object-cover" />
        </div>
      )}
      <FadeUp className={`flex flex-col gap-8 bg-bg-raised p-8 md:justify-center md:p-14 ${image ? "md:col-span-7" : "md:col-span-12"}`}>
        <p className="label text-text-accent">{block.label}</p>
        <h2 className="font-display text-section text-balance wrap-break-word">{block.heading}</h2>
        {block.text && <p className="max-w-prose whitespace-pre-line text-lead text-text-muted">{block.text}</p>}
        <dl className="border-b border-border-default">
          {block.credit ? (
            // A price with a credit line is a deposit, so it leads, on its own band.
            <div className="flex flex-col gap-2 bg-bg-canvas px-6 py-6 md:px-8">
              <dt className="label text-text-accent">Deposit on the full build</dt>
              <dd className="font-display text-section wrap-break-word">{block.price}</dd>
              <dd className="font-display text-index text-text-accent">{block.credit}</dd>
            </div>
          ) : (
            <div className="flex items-baseline justify-between gap-6 border-t border-border-default py-4">
              <dt className="label text-text-muted">Price</dt>
              <dd className="font-display text-title">{block.price}</dd>
            </div>
          )}
          {block.facts?.map((fact, index) => (
            <div key={fact.id ?? index} className="flex items-baseline justify-between gap-6 border-t border-border-default py-4">
              <dt className="label text-text-muted">{fact.label}</dt>
              <dd className="font-display text-subtitle">{fact.value}</dd>
            </div>
          ))}
        </dl>
        {block.includes && <p className="whitespace-pre-line">{block.includes}</p>}
      </FadeUp>
    </section>
  );
}
