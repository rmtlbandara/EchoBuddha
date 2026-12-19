import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import sharp from "sharp";
import { orderReadings, latestReadings, readingGroups } from "../src/utils/readingCollection.ts";
import { requirePublicationArt } from "../src/utils/publicationArt.ts";

const read = file => fs.readFileSync("dist/" + file, "utf8");
const archive = read("articles/index.html");

test("an incomplete publication fails with an actionable location", () => {
  for (const image of [undefined, "/og-learn.png", "/images/studies/missing-file.webp"]) {
    assert.throws(() => requirePublicationArt("/learn/example/", "study", image, 1200), /example.*cardImage/);
  }
});

test("all current archive images are distinct editorial assets and agree with destinations and social previews", async () => {
  const cards = [...archive.matchAll(/<article class="article-card"[^>]*>([\s\S]*?)<\/article>/g)];
  const items = [...archive.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(m => JSON.parse(m[1])).find(x => x["@type"] === "ItemList").itemListElement;
  assert.equal(cards.length, items.length);
  const seen = new Set();
  for (const [i, [, card]] of cards.entries()) {
    const href = new URL(items[i].url).pathname;
    const image = card.match(/<img\b[^>]* src="([^"]+)"/)?.[1];
    assert.ok(image && !seen.has(image), href);
    seen.add(image);
    if (href.startsWith("/articles/")) {
      assert.ok(card.includes(image.replace(".webp", "-240.avif 240w")), href);
      assert.ok(card.includes(image.replace(".webp", "-240.webp 240w")), href);
    }
    const meta = await sharp("dist" + image).metadata();
    requirePublicationArt(href, href.startsWith("/learn/") ? "study" : "article", image, meta.width);
    assert.equal(meta.width * 9, meta.height * 16);
    assert.ok(card.includes(`class="article-art" href="${href}"`));
    assert.match(card, /<img\b[^>]* alt=""/);
    assert.ok(read(href.slice(1) + "index.html").includes(`property="og:image" content="https://echobuddha.com${image}"`), href);
  }
});

test("future collections retain order, unknown dates, ties and exceptional writing without public fixtures", () => {
  for (const count of [0, 1, 51, 100, 500]) {
    const items = Array.from({ length: count }, (_, i) => ({
      title: i === 12 ? "paṭiccasamuppāda".repeat(16) : "Example " + i,
      href: "/" + String(count - i).padStart(3, "0") + "/",
      date: "2026-01-01", description: i === 18 ? "Long ".repeat(250) : ""
    }));
    const sorted = orderReadings([...items, { href: "/future/", title: "", date: "2030-01-01" }], "2026-01-02");
    assert.deepEqual(sorted, [...items].reverse());
    assert.deepEqual(latestReadings(sorted), sorted.slice(0, 3));
    const groups = readingGroups(sorted, item => item.description);
    assert.deepEqual(groups.flat(), sorted);
    for (const group of groups) {
      if (group.length > 1) assert.ok(group.every(item => item.title.length <= 120 && item.description.length <= 240));
    }
  }
  const dated = orderReadings([{ href: "/old/", title: "Undated" }], "2026-01-02");
  assert.equal(dated.length, 1);
  assert.deepEqual(latestReadings(dated), []);
});

test("the leaf and wordmark are local, scalable and available at real browser sizes", async () => {
  for (const size of [16, 32, 48, 96, 180, 192, 512]) {
    const file = size === 180 ? "apple-touch-icon.png" : (size > 180 ? "icon" : "favicon") + `-${size}x${size}.png`;
    const meta = await sharp("dist/" + file).metadata();
    assert.deepEqual([meta.width, meta.height], [size, size]);
  }
  for (const asset of ["leaf", "publisher-logo", "echo-buddha"]) {
    const svg = read("images/" + asset + ".svg");
    assert.match(svg, /<path /);
    assert.doesNotMatch(svg, /<(script|text|foreignObject|image)\b|onload=|href=/i);
  }
});
