/** Creates the proposals the e2e tests open, in the development database. */
import config from "@payload-config";
import { getPayload } from "payload";
import sharp from "sharp";
import { E2E_PROPOSALS, E2E_STORY } from "./constants";
import { removeProposals } from "./remove-proposals";

const payload = await getPayload({ config });
await removeProposals(payload);
for (const [kind, proposal] of Object.entries(E2E_PROPOSALS)) {
  await payload.create({
    collection: "proposals",
    data: {
      ...proposal,
      title: `Title of ${proposal.slug}`,
      clientName: `Client of ${proposal.slug}`,
      status: kind === "draft" ? "draft" : "live",
      expiresAt: kind === "expired" ? new Date(Date.now() - 60_000).toISOString() : null,
    },
  });
}

// This script runs outside Next, so there is no page cache to clear.
const context = { disableRevalidate: true };
const data = await sharp({ create: { width: 1600, height: 1100, channels: 3, background: "#7d786e" } }).jpeg().toBuffer();
const image = await payload.create({ context, collection: "media", data: { alt: E2E_STORY.alt }, file: { data, name: "e2e-image.jpg", mimetype: "image/jpeg", size: data.length } });

await payload.create({
  collection: "proposals",
  data: {
    title: "E2E story",
    slug: E2E_STORY.slug,
    password: E2E_STORY.password,
    clientName: "E2E client",
    status: "live",
    sections: [
      { blockType: "cover", title: "Cover title for the story", subtitle: "Cover subtitle line", date: "2026-03-09T12:00:00.000Z" },
      { blockType: "summaryList", heading: "Summary heading", items: [{ label: "Summary label", text: "Summary text that is long enough to run over a line." }] },
      { blockType: "problem", quote: "A problem in the client's words.", attribution: "Problem attribution", points: [{ title: "Problem point", text: "Problem point text." }] },
      { blockType: "statsRow", heading: "Figures heading", stats: [{ figure: "73%", label: "Figure label", text: "Figure text." }], takeaway: "Figures takeaway.", sources: "Figures source" },
      { blockType: "comparisonPanels", lead: "Comparison lead sentence.", rows: [{ topic: "Topic", before: "Before text.", after: "After text." }] },
      { blockType: "galleryFeature", heading: "Gallery heading", items: [{ image: image.id, title: "Gallery title", text: "Gallery text." }] },
      { blockType: "scope", heading: "Scope heading", safeguards: [{ title: "Safeguard title", text: "Safeguard text." }] },
      { blockType: "pricing", heading: "Pricing heading", options: [{ name: "Option name", price: "$1,250", description: "Option text." }] },
      { blockType: "timelineGantt", heading: "Timeline heading", phases: [{ name: "First phase", duration: "Weeks 1\u20132", weeks: 2 }, { name: "Last phase", duration: "Weeks 3\u20135", startWeek: 3, weeks: 3 }] },
      { blockType: "credentials", heading: "Credentials heading", text: "Credentials text.", points: [{ text: "Credentials point" }] },
      { blockType: "faq", heading: "Questions heading", items: [{ question: "A question?", answer: "An answer." }] },
      { blockType: "highlights", headline: "Highlights headline", cards: [{ label: "Card label", figure: "Card figure", text: "Card text." }] },
      { blockType: "nextSteps", heading: "Next heading", steps: [{ text: "Final step" }], message: "Closing message.", email: "e2e@example.invalid", calendarUrl: "https://example.invalid/book" },
    ],
  },
});
process.exit(0);
