import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { mainContent } from "../scripts/content-audit-lib.mjs";

function page(route) {
  return mainContent(fs.readFileSync(`dist${route}index.html`, "utf8"));
}

test("each dictionary term has one alphabetical destination and one entry link", () => {
  const html = page("/learn/buddhist-dictionary/");
  const groups = [...html.matchAll(/<section class="dictionary-letter"[^>]*>([\s\S]*?)<\/section>/g)];
  const entries = [];
  for (const [, group] of groups) {
    const letter = group.match(/<h2 id="letter-([^"]+)"/)[1];
    assert.ok(html.includes(`href="#letter-${letter}"`));
    for (const [, href, term] of group.matchAll(/<dt[^>]*><a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)) {
      assert.equal(term[0].toUpperCase(), letter);
      entries.push(href);
    }
  }
  const base = "/learn/buddhist-dictionary/";
  const expected = fs.readdirSync("dist" + base, { withFileTypes: true })
    .filter(entry => entry.isDirectory()).map(entry => base + entry.name + "/");
  assert.ok(expected.length > 0);
  assert.deepEqual(entries.sort(), expected.sort());
});

test("contents in each handbook chapter link to its actual sections before the reader reaches them", () => {
  const base = "/learn/buddhist-handbook/";
  for (const entry of fs.readdirSync("dist" + base, { withFileTypes: true }).filter(entry => entry.isDirectory())) {
    const html = page(base + entry.name + "/");
    const contents = html.match(/<details class="reading-contents"[^>]*>([\s\S]*?)<\/details>/)[1];
    const destinations = [...contents.matchAll(/href="#(section-\d+)"/g)].map(match => match[1]);
    const headings = [...html.matchAll(/<h2 id="(section-\d+)"/g)].map(match => match[1]);
    assert.ok(headings.length > 0);
    assert.deepEqual(destinations, headings);
    assert.ok(html.indexOf(contents) < html.indexOf('<h2 id="section-1"'));
  }
});
