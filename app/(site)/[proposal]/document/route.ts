import { notFound, redirect } from "next/navigation";
import { loadImages } from "@/lib/pdf/load-images";
import { renderProposalPdf } from "@/lib/pdf/render";
import { hasAccess } from "@/lib/proposal-session";
import { findViewableProposal, getProposalContent } from "@/lib/proposals";

/** The proposal as a PDF file, made here so that it does not depend on the visitor's browser or screen. */
export async function GET(_request: Request, { params }: RouteContext<"/[proposal]/document">) {
  const found = await findViewableProposal((await params).proposal);
  if (!found) notFound();
  // Without access, send the visitor to the password gate.
  if (!(await hasAccess(found))) redirect(`/${found.slug}`);

  const proposal = await getProposalContent(found.id);
  const pdf = await renderProposalPdf(proposal, await loadImages(proposal));
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${found.slug}.pdf"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
