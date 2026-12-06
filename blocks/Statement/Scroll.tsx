import { ScrubWords } from "@/components/motion/ScrubWords";
import type { BlockProps } from "../types";

export function StatementScroll({ block }: BlockProps<"statement">) {
  return (
    <section className="page-x section-y flex min-h-[80svh] items-center border-t border-border-default">
      <ScrubWords className="max-w-[14.5em] font-display text-headline text-balance wrap-break-word">{block.sentence}</ScrubWords>
    </section>
  );
}
