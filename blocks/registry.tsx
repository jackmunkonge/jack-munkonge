import type { ComponentType, Key } from "react";
import { ApproachScroll } from "./Approach/Scroll";
import { ContextScroll } from "./Context/Scroll";
import { CoverScroll } from "./Cover/Scroll";
import { ImageScroll } from "./Image/Scroll";
import { InvestmentScroll } from "./Investment/Scroll";
import { NextStepsScroll } from "./NextSteps/Scroll";
import { QuoteScroll } from "./Quote/Scroll";
import { SelectedWorkScroll } from "./SelectedWork/Scroll";
import { StatementScroll } from "./Statement/Scroll";
import { TimelineScroll } from "./Timeline/Scroll";
import type { BlockProps, Section } from "./types";

/** The renderers for every block type. A new block is one folder and one entry here. */
export const blockRegistry: { [K in Section["blockType"]]: { Scroll: ComponentType<BlockProps<K>> } } = {
  cover: { Scroll: CoverScroll },
  statement: { Scroll: StatementScroll },
  context: { Scroll: ContextScroll },
  approach: { Scroll: ApproachScroll },
  timeline: { Scroll: TimelineScroll },
  investment: { Scroll: InvestmentScroll },
  selectedWork: { Scroll: SelectedWorkScroll },
  image: { Scroll: ImageScroll },
  quote: { Scroll: QuoteScroll },
  nextSteps: { Scroll: NextStepsScroll },
};

export function renderScroll(block: Section, proposal: BlockProps<Section["blockType"]>["proposal"], key: Key) {
  // The entry is chosen by the block's own type, which TypeScript cannot follow through the lookup.
  const Scroll = blockRegistry[block.blockType].Scroll as ComponentType<BlockProps<Section["blockType"]>>;
  return <Scroll key={key} block={block} proposal={proposal} />;
}
