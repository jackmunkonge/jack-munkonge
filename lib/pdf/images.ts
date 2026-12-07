import sharp from "sharp";
import type { Media, Proposal } from "../../payload-types";

export interface PdfImage {
  data: Buffer;
  width: number;
  height: number;
}

/** Every image the proposal shows. */
export function proposalMedia(proposal: Proposal): Media[] {
  const found = new Map<number, Media>();
  const add = (media: number | Media | null | undefined) => {
    if (media && typeof media === "object") found.set(media.id, media);
  };
  for (const block of proposal.sections ?? []) {
    if (block.blockType === "cover" || block.blockType === "coverSplit" || block.blockType === "coverCentred") add(block.logo);
    if (block.blockType === "coverSplit") add(block.image);
    if (block.blockType === "galleryFeature" || block.blockType === "galleryGrid") for (const item of block.items) add(item.image);
    if (block.blockType === "galleryStack") add(block.image);
    if (block.blockType === "offer" || block.blockType === "credentials") add(block.image);
  }
  return [...found.values()];
}

/** PDFs take neither WebP, AVIF nor SVG, so every image becomes a JPEG of a sensible size. */
export async function toPdfImage(source: Buffer): Promise<PdfImage> {
  const { data, info } = await sharp(source)
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .flatten({ background: "#ffffff" })
    .jpeg({ quality: 82 })
    .toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}
