import type { ComponentType, Key } from "react";
import { ComparisonPanelsScroll, ComparisonTableScroll } from "./Comparison/Scroll";
import { CoverCentredScroll, CoverScroll, CoverSplitScroll } from "./Cover/Scroll";
import { CredentialsScroll } from "./Credentials/Scroll";
import { FaqScroll } from "./Faq/Scroll";
import { GalleryFeatureScroll, GalleryGridScroll, GalleryStackScroll } from "./Gallery/Scroll";
import { HighlightsScroll } from "./Highlights/Scroll";
import { NextStepsScroll } from "./NextSteps/Scroll";
import { ObjectionsScroll } from "./Objections/Scroll";
import { OfferScroll } from "./Offer/Scroll";
import { PricingScroll } from "./Pricing/Scroll";
import { ProblemScroll } from "./Problem/Scroll";
import { ScopeScroll } from "./Scope/Scroll";
import { StatsRowScroll, StatsSplitScroll, StatsSumScroll } from "./Stats/Scroll";
import { SummaryColumnsScroll, SummaryListScroll } from "./Summary/Scroll";
import { TimelineBandsScroll, TimelineGanttScroll } from "./TimelineSchedule/Scroll";
import type { BlockProps, Section } from "./types";

/** The renderers for every block type. A new block is one folder and one entry here. */
export const blockRegistry: { [K in Section["blockType"]]: { Scroll: ComponentType<BlockProps<K>> } } = {
  cover: { Scroll: CoverScroll },
  coverSplit: { Scroll: CoverSplitScroll },
  coverCentred: { Scroll: CoverCentredScroll },
  summaryList: { Scroll: SummaryListScroll },
  summaryColumns: { Scroll: SummaryColumnsScroll },
  problem: { Scroll: ProblemScroll },
  statsRow: { Scroll: StatsRowScroll },
  statsSplit: { Scroll: StatsSplitScroll },
  statsSum: { Scroll: StatsSumScroll },
  comparisonPanels: { Scroll: ComparisonPanelsScroll },
  comparisonTable: { Scroll: ComparisonTableScroll },
  galleryFeature: { Scroll: GalleryFeatureScroll },
  galleryGrid: { Scroll: GalleryGridScroll },
  galleryStack: { Scroll: GalleryStackScroll },
  objections: { Scroll: ObjectionsScroll },
  offer: { Scroll: OfferScroll },
  scope: { Scroll: ScopeScroll },
  timelineGantt: { Scroll: TimelineGanttScroll },
  timelineBands: { Scroll: TimelineBandsScroll },
  pricing: { Scroll: PricingScroll },
  credentials: { Scroll: CredentialsScroll },
  faq: { Scroll: FaqScroll },
  highlights: { Scroll: HighlightsScroll },
  nextSteps: { Scroll: NextStepsScroll },
};

export function renderScroll(block: Section, proposal: BlockProps<Section["blockType"]>["proposal"], key: Key) {
  // The entry is chosen by the block's own type, which TypeScript cannot follow through the lookup.
  const Scroll = blockRegistry[block.blockType].Scroll as ComponentType<BlockProps<Section["blockType"]>>;
  return <Scroll key={key} block={block} proposal={proposal} />;
}
