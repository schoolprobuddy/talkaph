import assert from "node:assert/strict";
import test from "node:test";
import {
  PACK1_GUMROAD_LABEL,
  PACK1_GUMROAD_URL,
  SAMPLER_GUMROAD_URL,
  gumroadCta,
} from "./products.mjs";

test("both Gumroad URLs ship unset", () => {
  assert.equal(PACK1_GUMROAD_URL, "");
  assert.equal(SAMPLER_GUMROAD_URL, "");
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
