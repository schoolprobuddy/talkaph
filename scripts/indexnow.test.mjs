import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { buildIndexNowBody, discoverPublicPaths, findIndexNowKey } from "./indexnow.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("the public key file matches its filename", () => {
  const key = findIndexNowKey(path.join(root, "public"));
  assert.match(key, /^[a-f0-9]{32}$/);
});

test("changed public pages are included and recording tools are not", () => {
  const paths = discoverPublicPaths(path.join(root, "app"));
  for (const routePath of [
    "/",
    "/about",
    "/contact",
    "/privacy",
    "/blog/tagalog-christmas-phrases",
    "/blog/tagalog-new-year-phrases",
    "/packs/meet-the-filipino-family",
    "/free/meeting-the-filipino-family",
    "/learn/tagalog",
  ]) {
    assert.ok(paths.includes(routePath), `missing ${routePath}`);
  }
  assert.equal(paths.some((routePath) => routePath.startsWith("/record")), false);
});

test("the IndexNow body points at the apex key file", () => {
  const key = findIndexNowKey(path.join(root, "public"));
  const body = buildIndexNowBody(key, ["/", "/blog/tagalog-christmas-phrases"]);
  assert.equal(body.host, "talkaph.com");
  assert.equal(body.keyLocation, `https://talkaph.com/${key}.txt`);
  assert.deepEqual(body.urlList, [
    "https://talkaph.com",
    "https://talkaph.com/blog/tagalog-christmas-phrases",
  ]);
});
