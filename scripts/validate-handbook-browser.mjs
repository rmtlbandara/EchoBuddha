import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { chromium } from "playwright-core";
import { HANDBOOK_PATH, getHandbookPath, handbookPages, handbookParts } from "../src/data/handbook.ts";

const require = createRequire(import.meta.url);
const origin = process.env.AUDIT_BASE_URL || "http://127.0.0.1:4321";
const outDir = process.env.AUDIT_OUT_DIR || ".artifacts/handbook-browser";
const hub = `${HANDBOOK_PATH}/`;
const ethics = handbookPages.filter((chapter) => chapter.part === "part-3");
const viewports = [320, 390, 768, 1280, 1440];
const checks = [];
const browser = await chromium.launch({
  executablePath: process.env.CHROME_EXECUTABLE_PATH,
  headless: true
});

try {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));

  for (const width of viewports) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [hub, ...ethics.map(getHandbookPath)]) {
      const response = await page.goto(new URL(route, origin).href);
      assert.equal(response.status(), 200, route);
      const consent = page.locator("[data-consent-reject]");
      if (await consent.isVisible()) await consent.click();
      const heading = page.getByRole("heading", { level: 1 });
      assert.equal(await heading.count(), 1);
      const chapter = ethics.find((entry) => getHandbookPath(entry) === route);
      assert.equal(await heading.innerText(), chapter?.title ?? "Buddhist Life & Practice Handbook");

      const hero = page.locator("main header picture img");
      await hero.evaluate((img) => img.decode());
      const image = await hero.evaluate((img) => ({
        path: new URL(img.currentSrc).pathname,
        description: img.alt,
        width: img.naturalWidth,
        height: img.naturalHeight
      }));
      assert.ok(image.description && image.width > 0 && Math.abs(image.width / image.height - 16 / 9) < 0.01, JSON.stringify({ route, width, image }));
      assert.match(image.path, width <= 390 ? /-800\.avif$/ : /\.avif$/);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `Overflow at ${width}: ${route}`);
      assert.equal(await page.locator("script[src*='adsbygoogle'], .ad-slot").count(), 0, route);

      await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
      const issues = await page.evaluate(async () => {
        const result = await window.axe.run({
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }
        });
        return result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }));
      });
      assert.deepEqual(issues, [], `Accessibility at ${width}: ${route}`);
      if (chapter) {
        assert.equal(await page.locator(`main a[href="${hub}#part-3"]`).count(), 2, route);
        assert.equal(await page.locator(".source-list li").count(), chapter.sources.length, route);
      } else {
        assert.equal(await page.locator(".chapter-card").count(), handbookPages.length);
        await page.getByRole("link", { name: "Begin with the Buddha as refuge" }).focus();
        for (const part of handbookParts) {
          await page.keyboard.press("Tab");
          const link = page.getByRole("navigation", { name: "Handbook contents" }).locator(`a[href="#${part.id}"]`);
          assert.equal(await link.evaluate((element) => document.activeElement === element && element.matches(":focus-visible")), true);
        }
        await page.keyboard.press("Enter");
        assert.equal(new URL(page.url()).hash, "#part-3");
        assert.equal(await page.locator("#part-3 .chapter-card").count(), ethics.length);
      }
      checks.push({ route, width, status: 200, image: image.path, axeViolations: issues.length });

      if (width === 320 || width === 390 || width === 1280) {
        const reflow = await page.evaluate(() => {
          const root = document.documentElement;
          const originalStyle = root.getAttribute("style");
          const originalSize = parseFloat(getComputedStyle(root).fontSize);
          root.style.setProperty("transition", "none", "important");
          root.style.setProperty("font-size", `${originalSize * 2}px`, "important");
          const main = document.querySelector("main");
          const enlargedSize = parseFloat(getComputedStyle(root).fontSize);
          const enlarged = Math.abs(enlargedSize - originalSize * 2) < 0.01;
          const overflow = {
            document: root.scrollWidth - innerWidth,
            main: main.scrollWidth - main.clientWidth
          };
          const fits = overflow.document <= 0 && overflow.main <= 0;
          const protrudingElements = fits ? [] : [...document.querySelectorAll("body *")]
            .filter((element) => element.getBoundingClientRect().right > innerWidth + 0.5)
            .slice(0, 15)
            .map((element) => [element.tagName, element.getAttribute("class")]);
          if (originalStyle === null) root.removeAttribute("style");
          else root.setAttribute("style", originalStyle);
          return { enlarged, enlargedSize, originalSize, fits, overflow, protrudingElements };
        });
        assert.ok(reflow.enlarged && reflow.fits, `200% text reflow at ${width}: ${route} ${JSON.stringify(reflow)}`);
        checks.push({ route, width, textSizePercent: 200, reflow: true });
      }
    }
  }

  for (const [term, chapter] of [
    ["ten unwholesome actions", ethics[0]],
    ["pāṇātipāta", ethics[1]],
    ["panatipata", ethics[1]],
    ["stealing", ethics[2]],
    ["second precept", ethics[2]],
    ["taking what is not given", ethics[2]],
    ["adattadana", ethics[2]],
    ["adinnadana", ethics[2]],
    ["third precept", ethics[3]],
    ["sexual misconduct", ethics[3]],
    ["consent", ethics[3]],
    ["Buddhist ethics", ethics[3]],
    ["kamesu micchacara", ethics[3]],
    ["vipāka", ethics[4]],
    ["vipaka", ethics[4]]
  ]) {
    await page.goto(new URL("/search/", origin).href);
    await page.locator("#site-search-page-input").fill(term);
    await page.locator(`[data-search-results] a[href="${getHandbookPath(chapter)}"]`).first().waitFor();
    checks.push({ query: term, result: getHandbookPath(chapter) });
  }

  const staticPage = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 900 } });
  for (const chapter of ethics) {
    await staticPage.goto(new URL(getHandbookPath(chapter), origin).href);
    assert.equal(await staticPage.getByRole("heading", { name: chapter.title, level: 1 }).isVisible(), true);
    assert.equal(await staticPage.locator(".source-list").isVisible(), true);
    assert.ok(await staticPage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
    checks.push({ route: getHandbookPath(chapter), javaScriptEnabled: false, readingAvailable: true });
  }
  assert.deepEqual(errors, [], "Runtime errors during browser validation");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "handbook-browser-results.json"), JSON.stringify({ origin, checks }, null, 2) + "\n");
  console.log(`Handbook browser validation passed ${checks.length} checks at ${origin}.`);
} finally {
  await browser.close();
}
