import assert from "node:assert/strict";
import test from "node:test";
import { handleForm, MAX_EMAIL_PER_DAY, MAX_IP_PER_HOUR } from "./forms.mjs";

function memoryStore() {
  const rows = [];
  return {
    rows,
    async ensure() {},
    async countIpSince(ipHash, sinceIso) {
      return rows.filter((row) => row.ipHash === ipHash && row.createdAt >= sinceIso).length;
    },
    async countEmailSince(email, sinceIso) {
      return rows.filter((row) => row.email === email && row.createdAt >= sinceIso).length;
    },
    async insert(row) {
      rows.push(row);
    },
  };
}

function post(body, { ip = "203.0.113.10", origin } = {}) {
  const headers = { "content-type": "application/json", "cf-connecting-ip": ip };
  if (origin) headers.origin = origin;
  return new Request("https://talkaph.com/api/forms", {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
}

test("contribute submissions are stored", async () => {
  const store = memoryStore();
  const response = await handleForm(
    post({
      kind: "contribute",
      language: "Tagalog",
      type: "new_word",
      word_or_phrase: "Maligayang Pasko",
      english_meaning: "Merry Christmas",
      notes: "",
      submitter_name: "Ana",
      company: "",
    }),
    store,
  );
  assert.equal(response.status, 200);
  assert.equal(store.rows.length, 1);
  assert.equal(store.rows[0].kind, "contribute");
  const payload = JSON.parse(store.rows[0].payload);
  assert.equal(payload.word_or_phrase, "Maligayang Pasko");
  assert.equal(payload.submitter_name, "Ana");
  assert.equal(Object.hasOwn(payload, "company"), false);
});

test("contribute requires a language, a type, and some content", async () => {
  const store = memoryStore();
  const response = await handleForm(post({ kind: "contribute", language: "Tagalog" }), store);
  assert.equal(response.status, 400);
  assert.equal(store.rows.length, 0);
});

test("a filled honeypot looks successful and stores nothing", async () => {
  const store = memoryStore();
  const response = await handleForm(
    post({
      kind: "waitlist",
      email: "person@example.com",
      company: "Spam Co",
    }),
    store,
  );
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.ok, true);
  assert.equal(store.rows.length, 0);
});

test("waitlist and download require a real email", async () => {
  const store = memoryStore();
  const bad = await handleForm(post({ kind: "waitlist", email: "not-an-email" }), store);
  assert.equal(bad.status, 400);
  const good = await handleForm(post({ kind: "download", email: "Ana@Example.com", name: "Ana" }), store);
  assert.equal(good.status, 200);
  assert.equal(store.rows[0].email, "ana@example.com");
  assert.equal(store.rows[0].kind, "download");
});

test("contact requires an email and a message", async () => {
  const store = memoryStore();
  const bad = await handleForm(
    post({ kind: "contact", email: "a@b.co", message: "hi" }),
    store,
  );
  assert.equal(bad.status, 400);
  const good = await handleForm(
    post({ kind: "contact", email: "a@b.co", name: "Ana", message: "The audio on one phrase is unclear." }),
    store,
  );
  assert.equal(good.status, 200);
  assert.equal(store.rows[0].kind, "contact");
});

test("unknown kinds and non-JSON bodies are rejected", async () => {
  const store = memoryStore();
  const unknown = await handleForm(post({ kind: "checkout", email: "a@b.co" }), store);
  assert.equal(unknown.status, 400);
  const get = await handleForm(new Request("https://talkaph.com/api/forms"), store);
  assert.equal(get.status, 405);
  const text = await handleForm(
    new Request("https://talkaph.com/api/forms", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "hello",
    }),
    store,
  );
  assert.equal(text.status, 415);
  assert.equal(store.rows.length, 0);
});

test("a foreign Origin is rejected", async () => {
  const store = memoryStore();
  const response = await handleForm(
    post({ kind: "download", email: "a@b.co" }, { origin: "https://evil.example" }),
    store,
  );
  assert.equal(response.status, 403);
  assert.equal(store.rows.length, 0);
});

test("the same IP is rate limited", async () => {
  const store = memoryStore();
  const now = new Date("2026-11-29T00:00:00.000Z");
  for (let i = 0; i < MAX_IP_PER_HOUR; i += 1) {
    const response = await handleForm(
      post({ kind: "download", email: `person${i}@example.com` }, { ip: "198.51.100.8" }),
      store,
      now,
    );
    assert.equal(response.status, 200);
  }
  const blocked = await handleForm(
    post({ kind: "download", email: "extra@example.com" }, { ip: "198.51.100.8" }),
    store,
    now,
  );
  assert.equal(blocked.status, 429);
  assert.equal(store.rows.length, MAX_IP_PER_HOUR);
});

test("the same email is rate limited across addresses", async () => {
  const store = memoryStore();
  const now = new Date("2026-11-29T00:00:00.000Z");
  for (let i = 0; i < MAX_EMAIL_PER_DAY; i += 1) {
    const response = await handleForm(
      post({ kind: "waitlist", email: "same@example.com" }, { ip: `198.51.100.${i + 1}` }),
      store,
      now,
    );
    assert.equal(response.status, 200);
  }
  const blocked = await handleForm(
    post({ kind: "waitlist", email: "same@example.com" }, { ip: "198.51.100.50" }),
    store,
    now,
  );
  assert.equal(blocked.status, 429);
  assert.equal(store.rows.length, MAX_EMAIL_PER_DAY);
});
