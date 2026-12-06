import { Icon } from "@/components/Icon";
import { RevealLines } from "@/components/motion/RevealLines";
import { formatDate } from "@/lib/format";
import type { BlockProps } from "../types";

export function CoverScroll({ block, proposal }: BlockProps<"cover">) {
  return (
    <section className="page-x flex min-h-svh flex-col justify-between gap-12 pt-10 pb-24">
      <p className="label text-text-muted">Prepared for {block.clientName || proposal.clientName}</p>
      <RevealLines as="h1" onLoad className="max-w-[9em] font-display text-cover text-balance wrap-break-word">
        {block.title}
      </RevealLines>
      <div className="flex justify-between gap-6 border-t border-border-default pt-5">
        <p className="label text-text-muted">{block.date ? formatDate(block.date) : "Proposal"}</p>
        <p aria-hidden className="label flex items-center gap-2 text-text-muted">
          Scroll <Icon name="down" />
        </p>
      </div>
    </section>
  );
}
