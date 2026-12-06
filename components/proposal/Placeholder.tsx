import type { Proposal } from "@/payload-types";

/** For a live proposal that has no sections yet. */
export function Placeholder({ proposal }: { proposal: Pick<Proposal, "title" | "clientName"> }) {
  return (
    <div className="page-x flex min-h-dvh flex-col items-start justify-center gap-6 py-16">
      <p className="label text-text-muted">Prepared for {proposal.clientName}</p>
      <h1 className="font-display text-display text-balance wrap-break-word">{proposal.title}</h1>
      <p className="text-lead text-text-muted">The full proposal is being prepared.</p>
    </div>
  );
}
