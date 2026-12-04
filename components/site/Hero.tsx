import { RichText, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import type { Homepage } from "@/payload-types";

// The statement sits inside the page's <h1>, so its paragraphs become block spans.
const headingConverters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  paragraph: ({ node, nodesToJSX }) => <span className="block">{nodesToJSX({ nodes: node.children })}</span>,
});

export function Hero({ statement, intro, fallback }: { statement: Homepage["heroStatement"]; intro?: string | null; fallback: string }) {
  return (
    <section className="page-x section-y grid gap-10 md:grid-cols-12 md:gap-8">
      <h1 className="font-serif text-display text-balance md:col-span-11">
        {statement ? <RichText data={statement} converters={headingConverters} disableContainer /> : fallback}
      </h1>
      {intro && <p className="max-w-prose text-lead text-text-muted md:col-span-6 md:col-start-6">{intro}</p>}
    </section>
  );
}
