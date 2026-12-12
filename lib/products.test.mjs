import assert from "node:assert/strict";
import test from "node:test";
import {
  PACK1_GUMROAD_LABEL,
  PACK1_GUMROAD_URL,
  SAMPLER_GUMROAD_LABEL,
  SAMPLER_GUMROAD_URL,
  gumroadCta,
} from "./products.mjs";

const SAMPLER_HREF = "https://talkaphshop.gumroad.com/l/10-phrases-filipino-family";

test("the pack URL stays empty and the sampler URL is the shop link", () => {
  assert.equal(PACK1_GUMROAD_URL, "");
  assert.equal(SAMPLER_GUMROAD_URL, SAMPLER_HREF);
  assert.equal(SAMPLER_GUMROAD_LABEL, "Get it free on Gumroad");
});

test("the sampler button href is the Gumroad product", () => {
  assert.deepEqual(gumroadCta(SAMPLER_GUMROAD_URL), {
    mode: "gumroad",
    href: SAMPLER_HREF,
  });
});

test("Pack 1 still uses the waitlist", () => {
  assert.deepEqual(gumroadCta(PACK1_GUMROAD_URL), { mode: "form" });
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

test("the pack button label names both prices", () => {
  assert.equal(
    PACK1_GUMROAD_LABEL,
    "Buy on Gumroad — US$14.99 (launch week US$11.99 with code WAITLIST)",
  );
});
