// Photographs every proposal block with sample content, for the admin's block picker.
//
//   npm run previews
//
// Starts its own dev server on port 3200, so none may be running in this folder. To use one you already
// have, run it first and pass its address: PREVIEW_URL=http://localhost:3000 npm run previews
import { chromium } from "@playwright/test";
import { spawn, type ChildProcess } from "node:child_process";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { previewTypes } from "../lib/block-previews";

const OUT = path.join(process.cwd(), "public/block-previews");
const PORT = 3200;
// The admin shows these at about 3:2, so a taller block is cropped to its top.
const WIDTH = 1440;
const HEIGHT = 960;
const PAPER = "#f3f0e9";

async function waitFor(url: string, server?: ChildProcess) {
  for (let attempt = 0; attempt < 120; attempt++) {
    if (server?.exitCode !== null && server?.exitCode !== undefined) throw new Error("The dev server stopped. Is one already running in this folder?");
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      // Not up yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  throw new Error(`Nothing answered at ${url}`);
}

const base = process.env.PREVIEW_URL ?? `http://localhost:${PORT}`;
const server = process.env.PREVIEW_URL
  ? undefined
  : spawn("npx", ["next", "dev", "-p", String(PORT)], { stdio: "ignore", env: { ...process.env, NEXT_PUBLIC_SITE_URL: base, RESEND_API_KEY: "" } });

try {
  await mkdir(OUT, { recursive: true });
  await waitFor(`${base}/block-previews/${previewTypes[0]}`, server);

  const browser = await chromium.launch();
  // Reduced motion, so every line is already in place instead of waiting to be scrolled to.
  const context = await browser.newContext({ viewport: { width: WIDTH, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  let current = "";
  // Anything the browser complains about is worth knowing before the picture is trusted.
  page.on("console", (message) => ["error", "warning"].includes(message.type()) && console.warn(`  ${current}: ${message.text().slice(0, 300)}`));
  page.on("pageerror", (error) => console.warn(`  ${current}: ${error.message.slice(0, 300)}`));
  for (const type of previewTypes) {
    current = type;
    await page.goto(`${base}/block-previews/${type}`, { waitUntil: "networkidle" });
    // The development toolbar is not part of the block.
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    await page.evaluate(() => document.fonts.ready);
    const shot = await page.locator("main").screenshot();
    const { height = HEIGHT } = await sharp(shot).metadata();
    await sharp(shot)
      .extract({ left: 0, top: 0, width: WIDTH, height: Math.min(height, HEIGHT) })
      .resize(960, 640, { fit: "contain", position: "top", background: PAPER })
      .webp({ quality: 86 })
      .toFile(path.join(OUT, `${type}.webp`));
    console.log(`${type}: ${height}px tall`);
  }
  await browser.close();
} finally {
  server?.kill();
}
process.exit(0);
