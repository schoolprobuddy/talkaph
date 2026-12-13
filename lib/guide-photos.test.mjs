import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { GUIDE_CARD_IDS, TRIP_CARDS } from "./guide-photos.mjs";
import { KLOOK, KLOOK_AID } from "./klook.mjs";

const MAX_BYTES = 200 * 1024;
const ROOT = process.cwd();

test("guide photos are local WebP files under 200 KB", () => {
  const credits = fs.readFileSync(path.join(ROOT, "public/images/guides/CREDITS.md"), "utf8");
  assert.equal(TRIP_CARDS.length, 5);
  for (const card of TRIP_CARDS) {
    assert.equal(KLOOK[card.klookKey].includes(`aid=${KLOOK_AID}`), true, card.id);
    assert.ok(card.photos.length > 0, card.id);
    for (const photo of card.photos) {
      assert.ok(photo.alt.length > 10, photo.src);
      assert.ok(photo.width > 0 && photo.width <= 1200, photo.src);
      assert.ok(photo.height > 0, photo.src);
      assert.match(photo.license, /^CC BY(-SA)? \d/);
      assert.match(photo.licenseUrl, /^https:\/\/creativecommons\.org\/licenses\/by/);
      assert.equal(credits.includes(photo.author), true, photo.author);
      assert.equal(credits.includes(photo.sourceUrl), true, photo.sourceUrl);
      const file = path.join(ROOT, "public", photo.src);
      assert.equal(fs.existsSync(file), true, photo.src);
      const size = fs.statSync(file).size;
      assert.ok(size > 0 && size < MAX_BYTES, `${photo.src} is ${size} bytes`);
      assert.equal(photo.src.endsWith(".webp"), true);
    }
  }
});

test("built guides have trip cards, alt text, credits, and sponsored Klook links", () => {
  const out = path.join(ROOT, "out");
  assert.equal(fs.existsSync(out), true, "run npm run build before this test");
  for (const [route, ids] of Object.entries(GUIDE_CARD_IDS)) {
    const htmlPath = path.join(out, route.slice(1) + ".html");
    const html = fs.readFileSync(htmlPath, "utf8");
    assert.match(html, /Plan your trip/);
    assert.match(html, /Some links are affiliate links/);
    for (const id of ids) {
      const card = TRIP_CARDS.find((item) => item.id === id);
      assert.match(html, new RegExp(`See things to do in ${card.city} on Klook`));
      assert.match(html, new RegExp(`>things to do in ${card.city}</a>`));
      assert.match(html, new RegExp(`data-trip-card="${id}"`));
      for (const photo of card.photos) {
        assert.match(html, new RegExp(`src="${photo.src}"`));
        assert.match(html, new RegExp(`alt="${photo.alt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`));
        assert.match(html, new RegExp(`width="${photo.width}"`));
        assert.match(html, new RegExp(`height="${photo.height}"`));
        assert.match(html, new RegExp(photo.author.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
        assert.match(html, /loading="lazy"/);
      }
    }
    const anchors = [...html.matchAll(/<a\b[^>]*klook\.com[^>]*>/gi)].map((match) => match[0]);
    assert.ok(anchors.length >= ids.length, route);
    for (const anchor of anchors) {
      assert.match(anchor, /rel="sponsored nofollow noopener"/);
      assert.match(anchor, /target="_blank"/);
      assert.match(anchor, /aid=125678/);
    }
    const images = [...html.matchAll(/<img\b[^>]*\/images\/guides\/[^>]*>/gi)].map((match) => match[0]);
    assert.equal(images.length, ids.reduce((sum, id) => sum + TRIP_CARDS.find((card) => card.id === id).photos.length, 0));
    for (const image of images) {
      assert.match(image, /alt="[^"]+"/);
      assert.match(image, /width="\d+"/);
      assert.match(image, /height="\d+"/);
      assert.match(image, /loading="lazy"/);
    }
  }
});

test("each card image is inside a Klook affiliate link, and the credit is not", () => {
  const out = path.join(ROOT, "out");
  assert.equal(fs.existsSync(out), true, "run npm run build before this test");
  for (const [route, ids] of Object.entries(GUIDE_CARD_IDS)) {
    const html = fs.readFileSync(path.join(out, `${route.slice(1)}.html`), "utf8");
    for (const id of ids) {
      const card = TRIP_CARDS.find((item) => item.id === id);
      for (const photo of card.photos) {
        const imageAt = html.indexOf(`src="${photo.src}"`);
        assert.ok(imageAt > 0, photo.src);
        const open = html.lastIndexOf("<a ", imageAt);
        const close = html.indexOf("</a>", imageAt);
        assert.ok(open >= 0 && close > imageAt, photo.src);
        const anchor = html.slice(open, close);
        assert.match(anchor, /href="https:\/\/www\.klook\.com\/[^"]*aid=125678/);
        assert.match(anchor, /rel="sponsored nofollow noopener"/);
        assert.match(anchor, /target="_blank"/);
        assert.match(anchor, new RegExp(`aria-label="See things to do in ${card.city} on Klook"`));
        assert.equal(anchor.includes("Wikimedia Commons"), false, photo.src);
        assert.equal(anchor.includes(photo.author), false, photo.src);
      }
    }
  }
});
