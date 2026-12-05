import type { ComponentType, Key } from "react";
import { ApproachDocument } from "./Approach/Document";
import { ContextDocument } from "./Context/Document";
import { CoverDocument } from "./Cover/Document";
import { ImageDocument } from "./Image/Document";
import { InvestmentDocument } from "./Investment/Document";
import { NextStepsDocument } from "./NextSteps/Document";
import { QuoteDocument } from "./Quote/Document";
import { SelectedWorkDocument } from "./SelectedWork/Document";
import { StatementDocument } from "./Statement/Document";
import { TimelineDocument } from "./Timeline/Document";
import type { DocumentProps, Section } from "./types";

/**
 * The PDF renderers for every block type. Kept apart from the page renderers in `registry.tsx`, so the
 * pages do not load the PDF library.
 */
export const documentRegistry: { [K in Section["blockType"]]: ComponentType<DocumentProps<K>> } = {
  cover: CoverDocument,
  statement: StatementDocument,
  context: ContextDocument,
  approach: ApproachDocument,
  timeline: TimelineDocument,
  investment: InvestmentDocument,
  selectedWork: SelectedWorkDocument,
  image: ImageDocument,
  quote: QuoteDocument,
  nextSteps: NextStepsDocument,
};

export function renderDocument(block: Section, props: Omit<DocumentProps<Section["blockType"]>, "block">, key: Key) {
  // The entry is chosen by the block's own type, which TypeScript cannot follow through the lookup.
  const Renderer = documentRegistry[block.blockType] as ComponentType<DocumentProps<Section["blockType"]>>;
  return <Renderer key={key} block={block} {...props} />;
}
