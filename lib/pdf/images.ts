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
    if (block.blockType === "image") add(block.media);
    if (block.blockType === "selectedWork") {
      for (const project of block.projects) if (typeof project === "object") add(project.cover);
    }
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
