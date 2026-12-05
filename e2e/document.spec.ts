import { expect, test, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { E2E_PROPOSALS, E2E_STORY } from "./constants";

const address = `/${E2E_STORY.slug}/document`;

test.beforeEach(async ({ page }, info) => {
  await page.setExtraHTTPHeaders({ "x-nf-client-connection-ip": `e2e-${info.testId}-${Date.now()}` });
});

async function unlock(page: Page) {
  await page.goto(`/${E2E_STORY.slug}`);
  await page.getByLabel("Password", { exact: true }).fill(E2E_STORY.password);
  await page.getByRole("button", { name: "Open the proposal" }).click();
  await expect(page.getByRole("link", { name: "Save as PDF" })).toBeVisible();
}

test("leads to the gate without the cookie", async ({ page }) => {
  await page.goto(address);
  await expect(page).toHaveURL(new RegExp(`/${E2E_STORY.slug}$`));
  await expect(page.getByLabel("Password", { exact: true })).toBeVisible();

  const response = await page.request.get(address, { maxRedirects: 0 });
  expect(response.status()).toBe(307);
});

test("downloads a PDF from the proposal", async ({ page }) => {
  await unlock(page);
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: "Save as PDF" }).click()]);
  expect(download.suggestedFilename()).toBe(`${E2E_STORY.slug}.pdf`);
  expect((await readFile(await download.path())).subarray(0, 5).toString()).toBe("%PDF-");
});

test("gives every browser the same file", async ({ page, browser, baseURL }) => {
  await unlock(page);
  const here = await page.request.get(address);
  expect(here.headers()["content-type"]).toBe("application/pdf");
  expect(here.headers()["cache-control"]).toContain("no-store");

  // A visitor with a different screen, language, time zone and browser name.
  const other = await browser.newContext({ baseURL, viewport: { width: 320, height: 480 }, locale: "ja-JP", timezoneId: "Pacific/Auckland", userAgent: "Another browser" });
  await other.addCookies(await page.context().cookies());
  const there = await other.request.get(address);
  expect((await there.body()).equals(await here.body())).toBe(true);
  await other.close();
});

test("is not found for a draft", async ({ page }) => {
  const response = await page.request.get(`/${E2E_PROPOSALS.draft.slug}/document`);
  expect(response.status()).toBe(404);
});
