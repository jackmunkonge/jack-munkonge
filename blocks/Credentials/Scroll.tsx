import { FadeUp } from "@/components/motion/FadeUp";
import { RevealLines } from "@/components/motion/RevealLines";
import { Picture } from "@/components/site/Picture";
import type { BlockProps } from "../types";

export function CredentialsScroll({ block }: BlockProps<"credentials">) {
  const image = typeof block.image === "object" ? block.image : null;
  return (
    <section className="grid gap-12 border-t border-border-default md:grid-cols-12 md:gap-(--gutter)">
      {image && (
        <div className="aspect-4/5 overflow-hidden md:col-span-5 md:aspect-auto md:min-h-[44rem]">
          <Picture media={image} sizes="(min-width: 768px) 42vw, 100vw" className="size-full object-cover" />
        </div>
      )}
      <div className={`page-x section-y flex flex-col justify-between gap-14 md:px-0 md:pr-(--page-x) ${image ? "md:col-span-7" : "md:col-span-12 md:pl-(--page-x)"}`}>
        <div className="flex flex-col gap-6">
          {block.label && <p className="label text-text-accent">{block.label}</p>}
          <RevealLines className="font-display text-section text-balance wrap-break-word">{block.heading}</RevealLines>
          {block.text && <p className="max-w-prose whitespace-pre-line text-lead text-text-muted">{block.text}</p>}
        </div>
        {Boolean(block.points?.length) && (
          <FadeUp targets="li">
            <ul className="border-b border-border-default">
              {block.points!.map((point, index) => (
                <li key={point.id ?? index} className="border-t border-border-default py-4 font-display text-subtitle wrap-break-word">
                  {point.text}
                </li>
              ))}
            </ul>
          </FadeUp>
        )}
      </div>
    </section>
  );
}
