import { expect, test } from "@playwright/test";
import { E2E_EMAIL } from "./constants";

test.beforeEach(async ({ page }, info) => {
  // Netlify sets this header in production. A fresh value per test gives each its own rate limit.
  await page.setExtraHTTPHeaders({ "x-nf-client-connection-ip": `e2e-${info.testId}-${Date.now()}` });
  await page.goto("/#contact");
});

test("shows errors for invalid input and keeps what was typed", async ({ page }) => {
  await page.getByLabel("Email").fill("not-an-address");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await expect(page.getByText("Write a message.")).toBeVisible();
  await expect(page.getByLabel("Email")).toHaveValue("not-an-address");
});

test("shows a success message for a valid message", async ({ page }) => {
  await page.getByLabel("Name").fill("End to end");
  await page.getByLabel("Email").fill(E2E_EMAIL);
  await page.getByLabel("Message").fill("A test message.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("status")).toContainText("on its way");
});

test("does not scroll sideways", async ({ page }) => {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
});

test("refuses a fourth message in a short time", async ({ page }) => {
  for (let sent = 0; sent < 4; sent++) {
    await page.goto("/");
    await page.getByLabel("Name").fill("End to end");
    await page.getByLabel("Email").fill(E2E_EMAIL);
    await page.getByLabel("Message").fill("A test message.");
    await page.getByRole("button", { name: "Send message" }).click();
    if (sent < 3) await expect(page.getByRole("status")).toContainText("on its way");
  }
  await expect(page.getByText("Please try again in a few minutes")).toBeVisible();
});
