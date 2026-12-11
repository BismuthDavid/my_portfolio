/**
 * Captures real screenshots of the systems for the portfolio.
 *   node scripts/capture.mjs galshaket
 *   node scripts/capture.mjs url <slug> <url>      # any page with demo data (e.g. a staging/demo account)
 * Output: public/projects/<slug>/{desktop,mobile}.webp — picked up automatically by src/content/screens.ts.
 * Uses the locally installed Chrome (set CHROME_PATH to override).
 */
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const CHROME = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const sizes = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 2 },
  mobile: { width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function shoot(page, slug, name) {
  mkdirSync(`public/projects/${slug}`, { recursive: true });
  const png = await page.screenshot({ type: "png" });
  await sharp(png).resize({ width: name === "mobile" ? 780 : 2400, withoutEnlargement: true }).webp({ quality: 86 }).toFile(`public/projects/${slug}/${name}.webp`);
  console.log(`saved public/projects/${slug}/${name}.webp`);
}

const clickText = (page, text) =>
  page.evaluate((t) => {
    const el = [...document.querySelectorAll("button")].find((b) => b.textContent.trim().includes(t));
    el?.click();
    return !!el;
  }, text);

const flows = {
  // Enter kiosk mode, then fire the app's own local alarm simulation (no real alert data is used).
  async galshaket(page) {
    await page.goto("https://galshaket.com", { waitUntil: "domcontentloaded" });
    await sleep(2500);
    await clickText(page, "הפעלת המערכת");
    await sleep(4000);
    await page.click('[aria-label="פתח חלון הגדרות מערכת"]');
    await sleep(800);
    await page.evaluate(() => {
      const btns = [...document.querySelectorAll("button")];
      const i = btns.findIndex((b) => /אזעק|צבע אדום|טילים/.test(b.textContent));
      (btns[i] ?? btns.find((b) => b.textContent.includes("סימולצ")))?.click();
    });
    await sleep(1500);
  },
};

const [mode, slugArg, url] = process.argv.slice(2);
const slug = mode === "url" ? slugArg : mode;
if (!slug || (mode === "url" && !url) || (mode !== "url" && !flows[mode])) {
  console.error("usage: node scripts/capture.mjs galshaket | url <slug> <url>");
  process.exit(1);
}

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
try {
  for (const [name, viewport] of Object.entries(sizes)) {
    const page = await browser.newPage();
    await page.setViewport(viewport);
    if (mode === "url") {
      await page.goto(url, { waitUntil: "networkidle2" });
      await sleep(1500);
    } else await flows[mode](page);
    await shoot(page, slug, name);
    await page.close();
  }
} finally {
  await browser.close();
}
