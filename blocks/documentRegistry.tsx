import type { ComponentType, Key } from "react";
import { ComparisonDocument } from "./Comparison/Document";
import { CoverDocument } from "./Cover/Document";
import { CredentialsDocument } from "./Credentials/Document";
import { FaqDocument } from "./Faq/Document";
import { GalleryDocument, GalleryStackDocument } from "./Gallery/Document";
import { HighlightsDocument } from "./Highlights/Document";
import { NextStepsDocument } from "./NextSteps/Document";
import { ObjectionsDocument } from "./Objections/Document";
import { OfferDocument } from "./Offer/Document";
import { PricingDocument } from "./Pricing/Document";
import { ProblemDocument } from "./Problem/Document";
import { ScopeDocument } from "./Scope/Document";
import { StatsDocument } from "./Stats/Document";
import { SummaryDocument } from "./Summary/Document";
import { TimelineScheduleDocument } from "./TimelineSchedule/Document";
import type { DocumentProps, Section } from "./types";

/**
 * The PDF renderers for every block type. Kept apart from the page renderers in `registry.tsx`, so the
 * pages do not load the PDF library. The PDF draws every look of a slide the same way, so they share one.
 */
export const documentRegistry: { [K in Section["blockType"]]: ComponentType<DocumentProps<K>> } = {
  cover: CoverDocument,
  coverSplit: CoverDocument,
  coverCentred: CoverDocument,
  summaryList: SummaryDocument,
  summaryColumns: SummaryDocument,
  problem: ProblemDocument,
  statsRow: StatsDocument,
  statsSplit: StatsDocument,
  statsSum: StatsDocument,
  comparisonPanels: ComparisonDocument,
  comparisonTable: ComparisonDocument,
  galleryFeature: GalleryDocument,
  galleryGrid: GalleryDocument,
  galleryStack: GalleryStackDocument,
  objections: ObjectionsDocument,
  offer: OfferDocument,
  scope: ScopeDocument,
  timelineGantt: TimelineScheduleDocument,
  timelineBands: TimelineScheduleDocument,
  pricing: PricingDocument,
  credentials: CredentialsDocument,
  faq: FaqDocument,
  highlights: HighlightsDocument,
  nextSteps: NextStepsDocument,
};

export function renderDocument(block: Section, props: Omit<DocumentProps<Section["blockType"]>, "block">, key: Key) {
  // The entry is chosen by the block's own type, which TypeScript cannot follow through the lookup.
  const Renderer = documentRegistry[block.blockType] as ComponentType<DocumentProps<Section["blockType"]>>;
  return <Renderer key={key} block={block} {...props} />;
}
