import sharp from "sharp";
import { afterEach, describe, expect, it, vi } from "vitest";
import { proposalMedia, toPdfImage } from "@/lib/pdf/images";
import { opensWithCover, renderProposalPdf } from "@/lib/pdf/render";
import type { Proposal } from "@/payload-types";

const media = { id: 7, alt: "picture" };

/** One of every block a proposal can use. */
const proposal = {
  id: 1,
  title: "Fixed proposal",
  slug: "fixed",
  clientName: "Client",
  updatedAt: "2026-03-09T12:00:00.000Z",
  sections: [
    { blockType: "coverSplit", title: "Cover", subtitle: "A line", date: "2026-03-09T12:00:00.000Z", image: media, logo: media },
    { blockType: "summaryColumns", heading: "Short version", items: [{ label: "Problem", text: "Demand." }] },
    { blockType: "problem", quote: "Overwhelmed.", attribution: "Client", points: [{ title: "Time", text: "Every order." }] },
    { blockType: "statsSum", heading: "Figures", lead: "1,000 \u00d7 2%", leadNote: "About 20", stats: [{ figure: "73%", label: "Social", text: "Find products." }], takeaway: "Own the store.", sources: "A\nB" },
    { blockType: "comparisonTable", lead: "Before and after", rows: [{ topic: "Orders", before: "DMs", after: "Checkout" }], excluded: [{ text: "App" }] },
    { blockType: "objections", heading: "Less?", objections: [{ quote: "Cheaper?", answer: "Possibly." }], checksLabel: "Check", checks: [{ title: "Scope", text: "Written." }] },
    { blockType: "galleryStack", heading: "One screen", image: media, title: "Home", caption: "A page.", later: [{ title: "Checkout" }], laterLabel: "On the call" },
    { blockType: "galleryGrid", heading: "Screens", items: [{ image: media, title: "Home", text: "A page." }], note: "Indicative." },
    { blockType: "offer", label: "Trial", heading: "A prototype", price: "$1,500", facts: [{ label: "Time", value: "2 weeks" }], includes: "Pages", credit: "Credited", image: media },
    { blockType: "scope", heading: "Three months", included: [{ text: "Storefront" }], safeguards: [{ title: "Fixed scope", text: "Written down." }] },
    { blockType: "pricing", heading: "Buy", options: [{ name: "Trial", price: "$1,500", featured: true }], paymentNote: "Three payments." },
    { blockType: "timelineGantt", heading: "Weeks", phases: [{ name: "Build", duration: "Weeks 1\u20133", startWeek: 1, weeks: 3 }], notes: [{ text: "Demos." }] },
    { blockType: "credentials", heading: "Why me", text: "Years.", points: [{ text: "You own it." }], image: media },
    { blockType: "faq", heading: "Questions", items: [{ question: "Cost?", answer: "Listed." }] },
    { blockType: "highlights", headline: "30 days", cards: [{ label: "Support", figure: "$750", text: "Monthly." }] },
    { blockType: "coverCentred", title: "Cover", logo: media },
    { blockType: "nextSteps", heading: "Next", message: "Ready when you are.", steps: [{ text: "Go" }], email: "a@example.invalid" },
  ],
} as unknown as Proposal;

const picture = async () => toPdfImage(await sharp({ create: { width: 800, height: 1200, channels: 3, background: "#777777" } }).webp().toBuffer());
const render = async (input = proposal) => renderProposalPdf(input, new Map([[media.id, await picture()]]));

/** Pages are listed uncompressed in the file. */
const pages = (pdf: Buffer) => pdf.toString("latin1").match(/\/Type \/Page\b/g)?.length ?? 0;

afterEach(() => vi.useRealTimers());

describe("proposal PDF", () => {
  it("finds each picture once", () => {
    expect(proposalMedia(proposal).map((item) => item.id)).toEqual([media.id]);
  });

  it("is the same file whenever it is made", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-01-01"));
    const first = await render();
    vi.setSystemTime(new Date("2031-07-15"));
    const second = await render();
    expect(first.subarray(0, 5).toString()).toBe("%PDF-");
    expect(second.equals(first)).toBe(true);
  });

  it("embeds every font it uses", async () => {
    const source = (await render()).toString("latin1");
    const fonts = [...source.matchAll(/\/BaseFont \/(\S+)/g)].map((match) => match[1]);
    expect(fonts.length).toBeGreaterThan(0);
    // Embedded subsets carry a six-letter tag; a bare name would rely on the reader's own fonts.
    for (const font of fonts) expect(font).toMatch(/^[A-Z]{6}\+/);
  });

  it("does not repeat the title when a cover has it", () => {
    for (const blockType of ["cover", "coverSplit", "coverCentred"]) expect(opensWithCover([{ blockType }] as unknown as Proposal["sections"])).toBe(true);
    expect(opensWithCover([{ blockType: "faq" }] as unknown as Proposal["sections"])).toBe(false);
    expect(opensWithCover([])).toBe(false);
  });

  it("runs long content onto more pages", async () => {
    const long = { ...proposal, sections: [{ blockType: "faq", heading: "Long", items: [{ question: "Long?", answer: "word ".repeat(4000) }] }] } as unknown as Proposal;
    expect(pages(await render(long))).toBeGreaterThan(2);
  });

  it("numbers the pages of a long document", async () => {
    // The page number is measured before the page count is known. Once the PDF passed ten pages its height had
    // grown past what a PDF can hold, and making the file failed.
    const long = { ...proposal, sections: [{ blockType: "faq", heading: "Long", items: [{ question: "Long?", answer: "word ".repeat(12000) }] }] } as unknown as Proposal;
    const pdf = await render(long);
    expect(pages(pdf)).toBeGreaterThan(10);
  });
});
