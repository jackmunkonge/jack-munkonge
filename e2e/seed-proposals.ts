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
const project = await payload.create({ context, collection: "projects", data: { title: "E2E project", slug: E2E_STORY.project, cover: image.id, featured: false } });

const text = (value: string) => ({
  root: {
    type: "root", direction: "ltr" as const, format: "" as const, indent: 0, version: 1,
    children: [{ type: "paragraph", direction: "ltr", format: "", indent: 0, version: 1, children: [{ type: "text", text: value, detail: 0, format: 0, mode: "normal", style: "", version: 1 }] }],
  },
});
await payload.create({
  collection: "proposals",
  data: {
    title: "E2E story",
    slug: E2E_STORY.slug,
    password: E2E_STORY.password,
    clientName: "E2E client",
    status: "live",
    sections: [
      { blockType: "cover", title: "Cover title for the story", date: "2026-03-09T12:00:00.000Z" },
      { blockType: "statement", sentence: "A statement that is long enough to run over several lines on any screen." },
      { blockType: "context", heading: "Context heading", body: text("Context body paragraph.") },
      { blockType: "approach", heading: "Approach heading", steps: ["One", "Two", "Three", "Four"].map((n) => ({ title: `Step ${n}`, description: `Description ${n}` })) },
      { blockType: "timeline", heading: "Timeline heading", phases: [{ name: "First phase", duration: "2 weeks" }, { name: "Last phase", duration: "3 weeks" }] },
      { blockType: "investment", heading: "Investment heading", currency: "GBP", items: [{ label: "First item", amount: 1000 }, { label: "Second item", amount: 250.5 }] },
      { blockType: "selectedWork", heading: "Work heading", projects: [project.id] },
      { blockType: "image", media: image.id, caption: "Image caption" },
      { blockType: "quote", quote: "A quoted sentence.", attribution: "Someone", role: "Director" },
      { blockType: "nextSteps", heading: "Next heading", steps: [{ text: "Final step" }], email: "e2e@example.invalid", calendarUrl: "https://example.invalid/book" },
    ],
  },
});
process.exit(0);
