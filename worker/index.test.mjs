import assert from "node:assert/strict";
import test from "node:test";
import worker from "./index.mjs";

test("www is a 301 and does not read static assets", async () => {
  let called = false;
  const response = await worker.fetch(
    new Request("https://www.talkaph.com/learn/tagalog?x=1"),
    { ASSETS: { fetch() { called = true; return new Response("asset"); } } },
  );
  assert.equal(called, false);
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "https://talkaph.com/learn/tagalog?x=1");
});

test("a missing D1 binding rejects the form", async () => {
  const response = await worker.fetch(
    new Request("https://talkaph.com/api/forms", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{}",
    }),
    { ASSETS: { fetch() { throw new Error("assets should not run"); } } },
  );
  assert.equal(response.status, 503);
  const body = await response.json();
  assert.equal(body.ok, false);
});

test("other paths are served from static assets", async () => {
  const response = await worker.fetch(new Request("https://talkaph.com/about"), {
    TALKAPH_DB: {},
    ASSETS: { fetch: () => new Response("page", { status: 200, headers: { "content-type": "text/html" } }) },
  });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "page");
});
