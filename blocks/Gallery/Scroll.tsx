import { Gallery, type GalleryItem } from "@/components/proposal/Gallery";
import type { BlockProps } from "../types";

function itemsOf(block: BlockProps<"galleryFeature">["block"] | BlockProps<"galleryGrid">["block"]) {
  return block.items.flatMap((item, index): GalleryItem[] =>
    typeof item.image === "object" ? [{ id: item.id ?? String(index), media: item.image, title: item.title, text: item.text }] : [],
  );
}

/** The first picture large, the rest in a column beside it. */
export function GalleryFeatureScroll({ block }: BlockProps<"galleryFeature">) {
  const items = itemsOf(block);
  return items.length > 0 ? <Gallery heading={block.heading} layout="feature" items={items} note={block.note} /> : null;
}

/** Two by two on the accent band. */
export function GalleryGridScroll({ block }: BlockProps<"galleryGrid">) {
  const items = itemsOf(block);
  return items.length > 0 ? <Gallery heading={block.heading} layout="grid" items={items} note={block.note} /> : null;
}

/** One picture in front of the names of the others. */
export function GalleryStackScroll({ block }: BlockProps<"galleryStack">) {
  if (typeof block.image !== "object") return null;
  return (
    <Gallery
      layout="stack"
      label={block.label}
      heading={block.heading}
      text={block.text}
      items={[{ id: block.id ?? "shown", media: block.image, title: block.title, text: block.caption }]}
      later={block.later.map((screen, index) => ({ id: screen.id ?? String(index), title: screen.title }))}
      laterLabel={block.laterLabel}
      note={block.note}
    />
  );
}
