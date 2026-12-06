import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gate } from "@/components/proposal/Gate";
import { Placeholder } from "@/components/proposal/Placeholder";
import { ScrollProposal } from "@/components/proposal/ScrollProposal";
import { getSettings } from "@/lib/content";
import { hasAccess } from "@/lib/proposal-session";
import { findViewableProposal, getProposalContent } from "@/lib/proposals";
import { unlock } from "./actions";

// Nothing here can be shown before the database and cookie have been read, so there is no instant shell.
// In production Next still sends status 200 before `notFound()` runs; the visitor gets the not-found page,
// marked noindex.
export const instant = false;

// Fixed on purpose: a shared link must reveal nothing about the proposal. The preview image is the site's.
export const metadata: Metadata = { title: "Proposal", robots: { index: false, follow: false } };

export default async function ProposalPage({ params }: PageProps<"/[proposal]">) {
  const proposal = await findViewableProposal((await params).proposal);
  if (!proposal) notFound();

  const unlocked = await hasAccess(proposal);

  return (
    <main>
      {!unlocked ? (
        <Gate clientName={proposal.clientName} email={(await getSettings()).email} action={unlock.bind(null, proposal.slug)} />
      ) : proposal.sections?.length ? (
        <ScrollProposal proposal={await getProposalContent(proposal.id)} />
      ) : (
        <Placeholder proposal={proposal} />
      )}
    </main>
  );
}
