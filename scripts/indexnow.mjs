import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const HOST = "talkaph.com";
const ORIGIN = `https://${HOST}`;
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

function isPrivate(routePath) {
  return (
    routePath === "/record" ||
    routePath.startsWith("/record/") ||
    routePath.startsWith("/record-")
  );
}

export function discoverPublicPaths(appDir) {
  const found = [];
  function walk(dir, route) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".") || entry.name === "api" || entry.name.startsWith("_")) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name.startsWith("@") || entry.name.includes("[") || entry.name.includes("]")) continue;
        const next =
          entry.name.startsWith("(") && entry.name.endsWith(")") ? route : `${route}/${entry.name}`;
        walk(full, next);
        continue;
      }
      if (entry.name !== "page.js" && entry.name !== "page.jsx") continue;
      found.push(route === "" ? "/" : route);
    }
  }
  walk(appDir, "");
  return [...new Set(found)]
    .filter((routePath) => !isPrivate(routePath))
    .sort((a, b) => {
      if (a === "/") return -1;
      if (b === "/") return 1;
      return a.localeCompare(b);
    });
}

export function findIndexNowKey(publicDir) {
  const hits = [];
  for (const name of fs.readdirSync(publicDir)) {
    if (!name.endsWith(".txt")) continue;
    const key = name.slice(0, -4);
    if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) continue;
    const body = fs.readFileSync(path.join(publicDir, name), "utf8").trim();
    if (body === key) hits.push(key);
  }
  if (hits.length !== 1) {
    throw new Error(`Expected one IndexNow key file in ${publicDir}, found ${hits.length}.`);
  }
  return hits[0];
}

export function buildIndexNowBody(key, paths) {
  return {
    host: HOST,
    key,
    keyLocation: `${ORIGIN}/${key}.txt`,
    urlList: paths.map((routePath) => (routePath === "/" ? ORIGIN : `${ORIGIN}${routePath}`)),
  };
}

async function main() {
  const submit = process.argv.includes("--submit");
  const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
  const key = findIndexNowKey(path.join(root, "public"));
  const paths = discoverPublicPaths(path.join(root, "app"));
  const body = buildIndexNowBody(key, paths);

  if (!submit) {
    console.log("Dry run. Nothing was sent to IndexNow.");
    console.log("After this branch is deployed, run: npm run indexnow -- --submit");
    console.log(JSON.stringify(body, null, 2));
    return;
  }

  const keyUrl = body.keyLocation;
  const keyResponse = await fetch(keyUrl);
  const keyBody = (await keyResponse.text()).trim();
  if (!keyResponse.ok || keyBody !== key) {
    console.error(`Refusing to submit. ${keyUrl} did not return the key (HTTP ${keyResponse.status}).`);
    console.error("Deploy first, then run this command again.");
    process.exit(1);
  }

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  const text = await response.text();
  console.log(`IndexNow HTTP ${response.status}`);
  if (text) console.log(text);
  if (!response.ok) process.exit(1);
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}
