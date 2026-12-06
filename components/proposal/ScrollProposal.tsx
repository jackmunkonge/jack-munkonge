import { renderScroll } from "@/blocks/registry";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import type { Proposal } from "@/payload-types";
import { ProgressChrome } from "./ProgressChrome";

export function ScrollProposal({ proposal }: { proposal: Proposal }) {
  const sections = proposal.sections ?? [];
  return (
    <SmoothScroll>
      <ProgressChrome slug={proposal.slug} />
      {/* A cover provides the page heading; without one first, it is still there for screen readers. */}
      {sections[0]?.blockType !== "cover" && <h1 className="sr-only">{proposal.title}</h1>}
      {/* Clipped, not hidden: hidden would stop the sticky labels from sticking. */}
      <div className="overflow-x-clip pb-24">
        {sections.map((section, index) => renderScroll(section, proposal, section.id ?? index))}
        <p className="label page-x border-t border-border-default pt-10 text-text-muted">Prepared for {proposal.clientName} · Not for circulation</p>
      </div>
    </SmoothScroll>
  );
}
