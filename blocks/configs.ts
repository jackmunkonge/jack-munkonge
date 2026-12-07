import type { Block } from "payload";
import { ComparisonPanelsBlock, ComparisonTableBlock } from "./Comparison/config";
import { CoverBlock, CoverCentredBlock, CoverSplitBlock } from "./Cover/config";
import { CredentialsBlock } from "./Credentials/config";
import { FaqBlock } from "./Faq/config";
import { GalleryFeatureBlock, GalleryGridBlock, GalleryStackBlock } from "./Gallery/config";
import { HighlightsBlock } from "./Highlights/config";
import { NextStepsBlock } from "./NextSteps/config";
import { ObjectionsBlock } from "./Objections/config";
import { OfferBlock } from "./Offer/config";
import { PricingBlock } from "./Pricing/config";
import { ProblemBlock } from "./Problem/config";
import { ScopeBlock } from "./Scope/config";
import { StatsRowBlock, StatsSplitBlock, StatsSumBlock } from "./Stats/config";
import { SummaryColumnsBlock, SummaryListBlock } from "./Summary/config";
import { TimelineBandsBlock, TimelineGanttBlock } from "./TimelineSchedule/config";

/**
 * Every block a proposal can be built from, in the order the admin offers them. A slide with more than one
 * look is one block for each look, sharing a name (`cover`, `coverSplit`, `coverCentred`) and an admin group.
 */
const blocks: Block[] = [
  CoverBlock,
  CoverSplitBlock,
  CoverCentredBlock,
  SummaryListBlock,
  SummaryColumnsBlock,
  ProblemBlock,
  StatsRowBlock,
  StatsSplitBlock,
  StatsSumBlock,
  ComparisonPanelsBlock,
  ComparisonTableBlock,
  GalleryFeatureBlock,
  GalleryGridBlock,
  GalleryStackBlock,
  ObjectionsBlock,
  OfferBlock,
  ScopeBlock,
  TimelineGanttBlock,
  TimelineBandsBlock,
  PricingBlock,
  CredentialsBlock,
  FaqBlock,
  HighlightsBlock,
  NextStepsBlock,
];

/** A picture of each block, taken by `npm run previews`, shown in the admin where a block is chosen. */
export const proposalBlocks: Block[] = blocks.map((block) => ({
  ...block,
  admin: { ...block.admin, images: { thumbnail: { url: `/block-previews/${block.slug}.webp`, alt: `What the ${block.labels?.singular ?? block.slug} block looks like` } } },
}));
