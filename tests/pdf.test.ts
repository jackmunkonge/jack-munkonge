import sharp from "sharp";
import { afterEach, describe, expect, it, vi } from "vitest";
import { proposalMedia, toPdfImage } from "@/lib/pdf/images";
import { renderProposalPdf } from "@/lib/pdf/render";
import type { Proposal } from "@/payload-types";

const text = (value: string) => ({ root: { children: [{ type: "paragraph", children: [{ type: "text", text: value, format: 3 }] }] } });
const media = { id: 7, alt: "picture" };

const proposal = {
  id: 1,
  title: "Fixed proposal",
  slug: "fixed",
  clientName: "Client",
  updatedAt: "2026-03-09T12:00:00.000Z",
  sections: [
    { blockType: "cover", title: "Cover", date: "2026-03-09T12:00:00.000Z" },
    { blockType: "statement", sentence: "A statement." },
    { blockType: "context", heading: "Context", body: text("Body.") },
    { blockType: "approach", heading: "Approach", steps: [{ title: "Step", description: "Description" }] },
    { blockType: "timeline", heading: "Timeline", phases: [{ name: "Phase", duration: "2 weeks" }] },
    { blockType: "investment", heading: "Investment", currency: "EUR", items: [{ label: "Item", amount: 10.5 }] },
    { blockType: "selectedWork", heading: "Work", projects: [{ id: 2, title: "Project", cover: media }] },
    { blockType: "image", media, caption: "Caption" },
    { blockType: "quote", quote: "Quoted.", attribution: "Someone" },
    { blockType: "nextSteps", heading: "Next", steps: [{ text: "Go" }], email: "a@example.invalid" },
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

  it("runs long content onto more pages", async () => {
    const long = { ...proposal, sections: [{ blockType: "context", heading: "Long", body: text("word ".repeat(4000)) }] } as unknown as Proposal;
    expect(pages(await render(long))).toBeGreaterThan(2);
  });
});
