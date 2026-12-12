import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { AFFILIATE_DISCLOSURE, KLOOK, KLOOK_AID, klookUrl } from "./klook.mjs";

test("klookUrl appends aid and keeps an existing query", () => {
  assert.equal(
    klookUrl("https://www.klook.com/en-PH/destination/c97-cebu/"),
    `https://www.klook.com/en-PH/destination/c97-cebu/?aid=${KLOOK_AID}`,
  );
  const withQuery = new URL(klookUrl("https://www.klook.com/en-PH/destination/c97-cebu/?q=1"));
  assert.equal(withQuery.searchParams.get("q"), "1");
  assert.equal(withQuery.searchParams.get("aid"), KLOOK_AID);
});

test("every destination constant carries the affiliate id", () => {
  for (const href of Object.values(KLOOK)) {
    assert.equal(new URL(href).searchParams.get("aid"), "125678");
    assert.match(href, /^https:\/\/www\.klook\.com\/en-PH\/destination\/c\d+-[a-z]+\/\?aid=125678$/);
  }
});

function walkHtml(dir, found = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, found);
    else if (entry.name.endsWith(".html")) found.push(full);
  }
  return found;
}

test("built pages: Klook links have aid and sponsored, other pages have no disclosure", () => {
  const out = path.join(process.cwd(), "out");
  assert.equal(fs.existsSync(out), true, "run npm run build before this test");
  const pages = walkHtml(out);
  assert.ok(pages.length > 0);
  let linked = 0;
  for (const file of pages) {
    const html = fs.readFileSync(file, "utf8");
    const hrefs = [...html.matchAll(/href="([^"]*klook\.com[^"]*)"/gi)].map((match) =>
      match[1].replaceAll("&amp;", "&"),
    );
    const hasDisclosure = html.includes(AFFILIATE_DISCLOSURE);
    if (hrefs.length === 0) {
      assert.equal(hasDisclosure, false, file);
      continue;
    }
    linked += 1;
    assert.equal(hasDisclosure, true, file);
    for (const href of hrefs) {
      const url = new URL(href);
      assert.equal(url.searchParams.get("aid"), "125678", href);
    }
    const anchors = [...html.matchAll(/<a\b[^>]*klook\.com[^>]*>/gi)].map((match) => match[0]);
    assert.ok(anchors.length > 0, file);
    for (const anchor of anchors) {
      assert.match(anchor, /rel="sponsored nofollow noopener"/);
      assert.match(anchor, /target="_blank"/);
    }
  }
  assert.equal(linked, 3);
});
