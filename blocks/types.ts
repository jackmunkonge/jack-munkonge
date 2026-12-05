import type { Proposal } from "@/payload-types";

export type Section = NonNullable<Proposal["sections"]>[number];
export type SectionOf<K extends Section["blockType"]> = Extract<Section, { blockType: K }>;

export interface BlockProps<K extends Section["blockType"]> {
  block: SectionOf<K>;
  proposal: Pick<Proposal, "clientName">;
}
