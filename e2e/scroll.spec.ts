import { expect, test, type Page } from "@playwright/test";
import { E2E_STORY } from "./constants";

const TEXT = [
  "Cover title for the story", "9 March 2026", "Cover subtitle line", "Summary heading", "Summary text that is long enough",
  "A problem in the client's words.", "Problem point text.", "Figures heading", "Figure text.", "Figures takeaway.",
  "Comparison lead sentence.", "Before text.", "After text.", "Gallery heading", "Gallery text.", "Scope heading", "Safeguard text.",
  "Pricing heading", "$1,250", "Option text.", "Timeline heading", "Last phase", "Credentials heading", "Credentials point",
  "Questions heading", "An answer.", "Highlights headline", "Card text.", "Next heading", "Closing message.", "Final step",
];

async function open(page: Page, id: string) {
  await page.setExtraHTTPHeaders({ "x-nf-client-connection-ip": `e2e-${id}-${Date.now()}` });
  await page.goto(`/${E2E_STORY.slug}`);
  await page.getByLabel("Password", { exact: true }).fill(E2E_STORY.password);
  await page.getByRole("button", { name: "Open the proposal" }).click();
  // The gate has a heading of its own, so wait for something only the proposal has.
  await expect(page.getByRole("link", { name: "Save as PDF" })).toBeVisible();
}

const sideways = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/** Text that is faded, clipped away or pushed off the side. Playwright counts transparent text as visible. */
const concealed = (page: Page) =>
  page.evaluate(() => {
    const hidden: string[] = [];
    for (const element of document.querySelectorAll<HTMLElement>("main :is(h1, h2, h3, p, th, td, li, figcaption)")) {
      if (element.closest(".sr-only") || element.getAttribute("aria-hidden") === "true") continue;
      let opacity = 1;
      let clipped = false;
      for (let node: Element | null = element; node; node = node.parentElement) {
        const style = getComputedStyle(node);
        opacity *= Number(style.opacity);
        clipped ||= style.visibility === "hidden" || style.clipPath !== "none";
      }
      const box = element.getBoundingClientRect();
      if (opacity < 0.99 || clipped || box.right > window.innerWidth + 1 || box.left < -1) hidden.push(element.textContent ?? "");
    }
    return hidden;
  });

test.describe("with reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("shows all the text without scrolling or animation", async ({ page }, info) => {
    await open(page, info.testId);
    for (const text of TEXT) await expect(page.getByText(text).first(), text).toBeVisible();
    expect(await concealed(page)).toEqual([]);
    await expect(page.locator("html.lenis, .reveal-line")).toHaveCount(0);
    expect(await sideways(page)).toBe(0);
  });
});

test("plays through to the end", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await open(page, info.testId);

  await expect(page.locator("html.lenis")).toHaveCount(1);

  // Wheel-sized steps, so every trigger sees the scroll pass it.
  const height = page.viewportSize()!.height;
  for (let step = 0; step < 80; step++) {
    const done = await page.evaluate((by) => {
      window.scrollBy({ top: by, behavior: "instant" });
      return window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    }, height / 3);
    await page.waitForTimeout(60);
    expect(await sideways(page)).toBe(0);
    if (done) break;
  }

  await expect(page.getByRole("link", { name: "Reply by email" })).toBeInViewport();
  await expect(page.getByRole("link", { name: "Save as PDF" })).toHaveAttribute("href", `/${E2E_STORY.slug}/document`);
  // Once passed, nothing is left half revealed.
  await expect.poll(() => concealed(page)).toEqual([]);
  expect(errors).toEqual([]);
});
