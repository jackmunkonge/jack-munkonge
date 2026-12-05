import { ClipReveal } from "@/components/motion/ClipReveal";
import { Picture } from "@/components/site/Picture";
import type { BlockProps } from "../types";

export function ImageScroll({ block }: BlockProps<"image">) {
  if (typeof block.media !== "object") return null;
  const caption = block.caption || block.media.caption;
  return (
    <figure className="py-8 md:py-16">
      {/* A fixed shape, so the page does not move when the image arrives. */}
      <ClipReveal className="aspect-4/5 md:aspect-auto md:h-svh">
        <Picture media={block.media} sizes="100vw" className="size-full object-cover" />
      </ClipReveal>
      {caption && <figcaption className="page-x mt-4 text-sm text-text-muted">{caption}</figcaption>}
    </figure>
  );
}
