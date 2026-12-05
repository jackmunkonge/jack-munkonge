import { expect, test, type Page } from "@playwright/test";
import { E2E_STORY } from "./constants";

test.skip(({ isMobile }) => !isMobile, "Tap targets matter on touch screens.");

/**
 * Controls smaller than 44px either way. Links inside running text are exempt, as are things placed off
 * screen for assistive technology or to catch bots.
 */
const tooSmall = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>("a[href], button, input, textarea")]
      .filter((element) => {
        // Added by the development server, not part of the site.
        if (element.closest("nextjs-portal, .sr-only, [aria-hidden='true']")) return false;
        if (element.tabIndex === -1 || element.classList.contains("sr-only")) return false;
        const style = getComputedStyle(element);
        const box = element.getBoundingClientRect();
        if (style.display === "inline" || style.visibility === "hidden" || box.width === 0) return false;
        return box.width < 43.5 || box.height < 43.5;
      })
      .map((element) => `${element.tagName} "${(element.textContent || element.getAttribute("aria-label") || element.getAttribute("name"))?.trim()}" ${Math.round(element.getBoundingClientRect().width)}x${Math.round(element.getBoundingClientRect().height)}`),
  );

const sideways = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

test("on the homepage and in its menu", async ({ page }) => {
  await page.goto("/");
  expect(await tooSmall(page)).toEqual([]);
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();
  expect(await tooSmall(page)).toEqual([]);
});

test("on the gate and through a proposal", async ({ page }, info) => {
  await page.setExtraHTTPHeaders({ "x-nf-client-connection-ip": `e2e-${info.testId}-${Date.now()}` });
  await page.goto(`/${E2E_STORY.slug}`);
  expect(await tooSmall(page)).toEqual([]);
  expect(await sideways(page)).toBe(0);
  await page.getByLabel("Password", { exact: true }).fill(E2E_STORY.password);
  await page.getByRole("button", { name: "Open the proposal" }).click();
  await expect(page.getByRole("link", { name: "Save as PDF" })).toBeVisible();
  expect(await tooSmall(page)).toEqual([]);
  expect(await sideways(page)).toBe(0);
});

test("on the not-found page", async ({ page }) => {
  await page.goto("/nonexistent");
  await expect(page.getByRole("link", { name: "Back to the homepage" })).toBeVisible();
  expect(await tooSmall(page)).toEqual([]);
});
