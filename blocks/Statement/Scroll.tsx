import { ScrubWords } from "@/components/motion/ScrubWords";
import type { BlockProps } from "../types";

export function StatementScroll({ block }: BlockProps<"statement">) {
  return (
    <section className="page-x section-y flex min-h-[80svh] items-center">
      <ScrubWords className="max-w-[20ch] font-serif text-display text-balance wrap-break-word md:ml-[8%]">{block.sentence}</ScrubWords>
    </section>
  );
}
