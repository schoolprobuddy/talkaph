import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  PACK1_CODE_ENDS_AT,
  PACK1_CODE_LINE,
  PACK1_GUMROAD_LABEL,
  PACK1_GUMROAD_URL,
  PACK1_PRICE_LABEL,
  SAMPLER_GUMROAD_LABEL,
  SAMPLER_GUMROAD_URL,
  gumroadCta,
  showPackCode,
} from "./products.mjs";

const SAMPLER_HREF = "https://talkaphshop.gumroad.com/l/10-phrases-filipino-family";
const PACK_HREF = "https://talkaphshop.gumroad.com/l/meet-the-filipino-family";

test("Pack 1 and the sampler point at their Gumroad products", () => {
  assert.equal(PACK1_GUMROAD_URL, PACK_HREF);
  assert.equal(PACK1_GUMROAD_LABEL, "Get Pack 1");
  assert.equal(PACK1_PRICE_LABEL, "US$14.99");
  assert.equal(PACK1_CODE_LINE, "Use code WAITLIST for US$3 off until 20 Dec.");
  assert.equal(SAMPLER_GUMROAD_URL, SAMPLER_HREF);
  assert.equal(SAMPLER_GUMROAD_LABEL, "Get it free on Gumroad");
});

test("the sampler button href is the Gumroad product", () => {
  assert.deepEqual(gumroadCta(SAMPLER_GUMROAD_URL), {
    mode: "gumroad",
    href: SAMPLER_HREF,
  });
});

test("Pack 1 uses the Gumroad link", () => {
  assert.deepEqual(gumroadCta(PACK1_GUMROAD_URL), {
    mode: "gumroad",
    href: PACK_HREF,
  });
});

test("an empty URL keeps the on-site form", () => {
  assert.deepEqual(gumroadCta(""), { mode: "form" });
  assert.deepEqual(gumroadCta("   "), { mode: "form" });
  assert.deepEqual(gumroadCta(undefined), { mode: "form" });
});

test("a set URL is the buy link", () => {
  assert.deepEqual(gumroadCta(" https://gumroad.com/l/example "), {
    mode: "gumroad",
    href: "https://gumroad.com/l/example",
  });
});

test("the WAITLIST code shows through the end of 20 Dec 2026 New Zealand time", () => {
  assert.equal(showPackCode("2026-12-20T23:59:59+13:00"), true);
  assert.equal(showPackCode("2026-12-20T10:59:59Z"), true);
  assert.equal(showPackCode(PACK1_CODE_ENDS_AT), false);
  assert.equal(showPackCode("2026-12-21T00:00:00+13:00"), false);
  assert.equal(showPackCode("2026-12-21T00:00:01+13:00"), false);
});

function walkHtml(dir, found = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, found);
    else if (entry.name.endsWith(".html")) found.push(full);
  }
  return found;
}

test("built pages: Get Pack 1 links to Gumroad and Pack 1 is not coming soon", () => {
  const out = path.join(process.cwd(), "out");
  assert.equal(fs.existsSync(out), true, "run npm run build before this test");
  const pages = walkHtml(out);
  const packFile = pages.find((file) => file.endsWith(`${path.sep}packs${path.sep}meet-the-filipino-family.html`));
  assert.ok(packFile, "pack page was not built");
  const pack = fs.readFileSync(packFile, "utf8");
  assert.match(pack, /Get Pack 1/);
  assert.match(pack, new RegExp(`href="${PACK_HREF.replaceAll("/", "\\/")}"`));
  assert.match(pack, /US\$14\.99/);
  assert.match(pack, /84 clips: 27 Tagalog, 32 Cebuano, and 25 Ilonggo, out of 54 phrases/);
  assert.doesNotMatch(pack, /55 phrases/);
  assert.doesNotMatch(pack, /85 clips/);
  assert.doesNotMatch(pack, /26 Ilonggo/);
  assert.match(pack, /Get updates on new packs/);
  assert.match(pack, /data-form-endpoint="\/api\/forms"/);
  assert.doesNotMatch(pack, /coming soon/i);
  assert.doesNotMatch(pack, /not up yet/i);
  assert.doesNotMatch(pack, /Join the waitlist/);
  if (showPackCode()) {
    assert.match(pack, /Use code WAITLIST for US\$3 off until 20 Dec\./);
  }

  const home = fs.readFileSync(pages.find((file) => file.endsWith(`${path.sep}index.html`)), "utf8");
  assert.match(home, /54 phrases in three languages/);
  assert.doesNotMatch(home, /55 phrases/);
  assert.match(home, /Get Pack 1/);
  assert.doesNotMatch(home, /for the waitlist/);
  assert.doesNotMatch(home, /coming soon/i);

  const samplerFile = pages.find((file) => file.endsWith(`${path.sep}free${path.sep}meeting-the-filipino-family.html`));
  const sampler = fs.readFileSync(samplerFile, "utf8");
  assert.match(sampler, new RegExp(`href="${PACK_HREF.replaceAll("/", "\\/")}"`));
  assert.match(sampler, /54 phrases in each language/);
  assert.doesNotMatch(sampler, /55 phrases/);
  assert.match(sampler, /Get Pack 1/);
  const llms = fs.readFileSync(path.join(process.cwd(), "public", "llms.txt"), "utf8");
  assert.match(llms, /54 phrases in each of the three languages, 84 clips/);
  assert.doesNotMatch(llms, /55 phrases/);
  assert.doesNotMatch(llms, /85 clips/);

  for (const file of pages) {
    const html = fs.readFileSync(file, "utf8");
    assert.doesNotMatch(html, /coming soon/i, file);
    assert.doesNotMatch(html, /Gumroad link is not up yet/, file);
  }
});
