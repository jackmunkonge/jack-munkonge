import { expect, test, type Page } from "@playwright/test";
import { E2E_PROPOSALS } from "./constants";

const { first, other, draft, expired } = E2E_PROPOSALS;

test.beforeEach(async ({ page }, info) => {
  // Netlify sets this header in production. A fresh value per test gives each its own rate limit.
  await page.setExtraHTTPHeaders({ "x-nf-client-connection-ip": `e2e-${info.testId}-${Date.now()}` });
});

async function enter(page: Page, password: string) {
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Open the proposal" }).click();
}

const title = (page: Page, slug: string) => page.getByRole("heading", { name: `Title of ${slug}` });
const gate = (page: Page, slug: string) => page.getByRole("heading", { name: `Prepared for Client of ${slug}` });
// Next keeps an empty alert on the page for announcing navigations, so match on the text.
const alert = (page: Page, text: string) => page.getByRole("alert").filter({ hasText: text });

test("shows a gate that reveals nothing but the client name", async ({ page }) => {
  const response = await page.goto(`/${first.slug}`);
  expect(response!.status()).toBe(200);
  expect(response!.headers()["cache-control"]).toContain("no-store");
  await expect(gate(page, first.slug)).toBeVisible();
  expect(await response!.text()).not.toContain(`Title of ${first.slug}`);
  await expect(page).toHaveTitle(/^Proposal/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
});

test("refuses a wrong password, including another proposal's", async ({ page }) => {
  await page.goto(`/${first.slug}`);
  await enter(page, other.password);
  await expect(alert(page, "That password is not right.")).toBeVisible();
  await expect(title(page, first.slug)).toHaveCount(0);
  expect(await page.context().cookies()).toEqual([]);
});

test("unlocks with the right password and stays unlocked", async ({ page }) => {
  await page.goto(`/${first.slug}`);
  await enter(page, first.password);
  await expect(title(page, first.slug)).toBeVisible();

  const [cookie] = await page.context().cookies();
  expect(cookie).toMatchObject({ name: `pp_${first.slug}`, path: `/${first.slug}`, httpOnly: true, secure: true, sameSite: "Lax" });

  await page.reload();
  await expect(title(page, first.slug)).toBeVisible();
});

test("keeps each proposal's cookie to itself", async ({ page, context }) => {
  await page.goto(`/${first.slug}`);
  await enter(page, first.password);
  await expect(title(page, first.slug)).toBeVisible();

  await page.goto(`/${other.slug}`);
  await expect(gate(page, other.slug)).toBeVisible();

  // Even renamed and moved by hand, the token does not fit another proposal.
  const [cookie] = await context.cookies();
  await context.addCookies([{ ...cookie, name: `pp_${other.slug}`, path: `/${other.slug}` }]);
  await page.reload();
  await expect(gate(page, other.slug)).toBeVisible();
  await expect(title(page, other.slug)).toHaveCount(0);
});

test("limits password attempts", async ({ page }) => {
  await page.goto(`/${other.slug}`);
  for (let attempt = 0; attempt < 5; attempt++) {
    await enter(page, "not the password");
    await expect(alert(page, "That password is not right.")).toBeVisible();
  }
  await enter(page, other.password);
  await expect(alert(page, "Too many attempts.")).toBeVisible();
  await expect(title(page, other.slug)).toHaveCount(0);
});

test("shows the not-found page for missing, draft and expired proposals", async ({ page }) => {
  for (const slug of ["nonexistent", draft.slug, expired.slug]) {
    await page.goto(`/${slug}`);
    await expect(page.getByText("There is nothing at this address."), slug).toBeVisible();
    await expect(page.locator('meta[name="robots"][content*="noindex"]').first(), slug).toBeAttached();
    await expect(page.getByLabel("Password", { exact: true })).toHaveCount(0);
  }
});
