import { RichText } from "@payloadcms/richtext-lexical/react";
import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

export function ContextScroll({ block }: BlockProps<"context">) {
  return (
    <section className="page-x section-y grid gap-8 border-t border-border-default md:grid-cols-12">
      <div className="md:col-span-3">
        <p className="label text-text-muted md:sticky md:top-12">{block.label || "Context"}</p>
      </div>
      <div className="md:col-span-8 md:col-start-5">
        <RevealLines className="font-serif text-title text-balance wrap-break-word">{block.heading}</RevealLines>
        <FadeUp targets=".rich-text > *" className="mt-10 md:mt-16">
          <RichText data={block.body} className="rich-text max-w-prose text-lead" />
        </FadeUp>
      </div>
    </section>
  );
}
