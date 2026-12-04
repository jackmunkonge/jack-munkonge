import type { Block } from "payload";
import { ApproachBlock } from "./Approach/config";
import { ContextBlock } from "./Context/config";
import { CoverBlock } from "./Cover/config";
import { ImageBlock } from "./Image/config";
import { InvestmentBlock } from "./Investment/config";
import { NextStepsBlock } from "./NextSteps/config";
import { QuoteBlock } from "./Quote/config";
import { SelectedWorkBlock } from "./SelectedWork/config";
import { StatementBlock } from "./Statement/config";
import { TimelineBlock } from "./Timeline/config";

/** Every block a proposal can be built from, in the order the admin offers them. */
export const proposalBlocks: Block[] = [
  CoverBlock,
  StatementBlock,
  ContextBlock,
  ApproachBlock,
  TimelineBlock,
  InvestmentBlock,
  SelectedWorkBlock,
  ImageBlock,
  QuoteBlock,
  NextStepsBlock,
];
