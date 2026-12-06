import { FadeUp } from "@/components/motion/FadeUp";

export interface Numbered {
  id?: string | null;
  title: string;
  text?: string | null;
}

/** Numbered points side by side, each under a rule. Stacks on phones. */
export function NumberedColumns({ items, className = "" }: { items: Numbered[]; className?: string }) {
  return (
    <FadeUp targets="li">
      <ol className={`grid gap-12 md:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] md:gap-(--gutter) ${className}`}>
        {items.map((item, index) => (
          <li key={item.id ?? index} className="flex flex-col gap-3.5 border-t border-border-strong pt-6">
            <p className="font-display text-index text-text-accent">No. {String(index + 1).padStart(2, "0")}</p>
            <h3 className="font-display text-subtitle wrap-break-word">{item.title}</h3>
            {item.text && <p className="max-w-prose whitespace-pre-line text-text-muted">{item.text}</p>}
          </li>
        ))}
      </ol>
    </FadeUp>
  );
}
