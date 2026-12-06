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
