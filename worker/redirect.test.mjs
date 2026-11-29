import assert from "node:assert/strict";
import test from "node:test";
import { wwwRedirect } from "./redirect.mjs";

function locationOf(response) {
  return response.headers.get("location");
}

test("www redirects to the apex and keeps the path and query", () => {
  const response = wwwRedirect(new Request("https://www.talkaph.com/learn/tagalog?x=1&y=2"));
  assert.equal(response.status, 301);
  assert.equal(locationOf(response), "https://talkaph.com/learn/tagalog?x=1&y=2");
});

test("www root redirects to the apex root", () => {
  const response = wwwRedirect(new Request("http://www.talkaph.com/"));
  assert.equal(response.status, 301);
  assert.equal(locationOf(response), "https://talkaph.com/");
});

test("www preserves a nested path", () => {
  const response = wwwRedirect(
    new Request("https://www.talkaph.com/packs/meet-the-filipino-family?ref=home"),
  );
  assert.equal(response.status, 301);
  assert.equal(
    locationOf(response),
    "https://talkaph.com/packs/meet-the-filipino-family?ref=home",
  );
});

test("the Host header is what decides the redirect", () => {
  const response = wwwRedirect(
    new Request("https://talkaph.com/blog/tagalog-christmas-phrases?q=1", {
      headers: { host: "www.talkaph.com" },
    }),
  );
  assert.equal(response.status, 301);
  assert.equal(
    locationOf(response),
    "https://talkaph.com/blog/tagalog-christmas-phrases?q=1",
  );
});

test("apex and preview hosts are not redirected", () => {
  assert.equal(wwwRedirect(new Request("https://talkaph.com/learn?x=1")), null);
  assert.equal(wwwRedirect(new Request("https://talkaph.example.workers.dev/learn")), null);
});
