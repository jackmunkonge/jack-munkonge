import { RichText } from "@payloadcms/richtext-lexical/react";
import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import type { BlockProps } from "../types";

export function ContextScroll({ block }: BlockProps<"context">) {
  return (
    <section className="page-x section-y grid gap-8 border-t border-border-default md:grid-cols-12">
      <div className="flex flex-col gap-4 md:col-span-4">
        <p className="label text-text-muted md:sticky md:top-12">{block.label || "Context"}</p>
        <RevealLines className="font-display text-section text-balance wrap-break-word">{block.heading}</RevealLines>
      </div>
      <FadeUp targets=".rich-text > *" className="md:col-span-7 md:col-start-6">
        <RichText data={block.body} className="rich-text max-w-[32em] text-lead" />
      </FadeUp>
    </section>
  );
}
