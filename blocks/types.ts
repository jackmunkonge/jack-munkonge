import type { PdfImage } from "@/lib/pdf/images";
import type { Proposal } from "@/payload-types";

export type Section = NonNullable<Proposal["sections"]>[number];
export type SectionOf<K extends Section["blockType"]> = Extract<Section, { blockType: K }>;

export interface BlockProps<K extends Section["blockType"]> {
  block: SectionOf<K>;
  proposal: Pick<Proposal, "clientName">;
}

export interface DocumentProps<K extends Section["blockType"]> extends BlockProps<K> {
  /** The proposal's pictures, already converted, by media id. */
  images: Map<number, PdfImage>;
}
