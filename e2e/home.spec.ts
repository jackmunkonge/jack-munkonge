import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("shows featured projects", async ({ page }) => {
  const projects = page.locator("#work article");
  await expect(projects.first()).toBeVisible();
  await expect(projects.first().getByRole("heading", { level: 3 })).not.toBeEmpty();
});

test("links to email and GitHub in the footer", async ({ page }) => {
  const footer = page.getByRole("contentinfo");
  await expect(footer.locator('a[href^="mailto:"]')).toBeVisible();
  await expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", /^https:\/\/(www\.)?github\.com\//);
  // The development database may have no LinkedIn address, in which case the footer leaves the link out.
  for (const link of await footer.getByRole("link", { name: "LinkedIn" }).all()) {
    await expect(link).toHaveAttribute("href", /^https:\/\/(www\.)?linkedin\.com\//);
  }
});

test("does not scroll sideways", async ({ page }) => {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
});

test("lists only the homepage in the sitemap", async ({ request, baseURL }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])).toEqual([`${baseURL}/`]);
});
