export const MAX_BODY_BYTES = 12_000;
export const MAX_IP_PER_HOUR = 8;
export const MAX_EMAIL_PER_DAY = 5;

const KINDS = new Set(["contribute", "waitlist", "download", "contact"]);
const LANGUAGES = new Set(["Tagalog", "Cebuano", "Ilonggo", "Other / Not sure"]);
const CONTRIBUTION_TYPES = new Set(["new_word", "new_voice", "correction", "review"]);

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

export function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

function clean(value, max) {
  if (typeof value !== "string") return "";
  return value.replace(/\u0000/g, "").trim().slice(0, max);
}

function validEmail(email) {
  if (!email || email.length > 200) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function hostnameOf(value) {
  try {
    return new URL(value).hostname.toLowerCase();
  } catch {
    return "";
  }
}

export function originAllowed(request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const originHost = hostnameOf(origin);
  if (!originHost) return false;
  const requestHost = requestHostname(request);
  return originHost === requestHost || originHost === "talkaph.com" || originHost === "www.talkaph.com";
}

function requestHostname(request) {
  const raw = request.headers.get("host") || new URL(request.url).host;
  return raw.split(":")[0].toLowerCase();
}

async function hashIp(ip) {
  const data = new TextEncoder().encode(`talkaph-forms-v1:${ip || "unknown"}`);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function clientIp(request) {
  return (
    request.headers.get("cf-connecting-ip") ||
    (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    "unknown"
  );
}

function validate(input) {
  const kind = clean(input.kind, 32);
  if (!KINDS.has(kind)) {
    return { error: "Unknown form." };
  }

  const email = clean(input.email, 200).toLowerCase();
  const name = clean(input.name, 120);
  const message = clean(input.message, 4000);

  if (kind === "contribute") {
    const language = clean(input.language, 40);
    const type = clean(input.type, 40);
    const word = clean(input.word_or_phrase, 300);
    const meaning = clean(input.english_meaning, 300);
    const notes = clean(input.notes, 4000);
    const submitter = clean(input.submitter_name, 120);
    if (!LANGUAGES.has(language) || !CONTRIBUTION_TYPES.has(type)) {
      return { error: "Please choose a language and a contribution type." };
    }
    if (!word && !notes) {
      return { error: "Add a word, a phrase, or a note." };
    }
    return {
      value: {
        kind,
        email: null,
        payload: { language, type, word_or_phrase: word, english_meaning: meaning, notes, submitter_name: submitter },
      },
    };
  }

  if (!validEmail(email)) {
    return { error: "Please enter a valid email address." };
  }

  if (kind === "contact") {
    if (message.length < 5) {
      return { error: "Please write a message." };
    }
    return { value: { kind, email, payload: { name, email, message } } };
  }

  return { value: { kind, email, payload: { name, email } } };
}

export function createD1Store(db) {
  return {
    async ensure() {
      await db
        .prepare(
          `CREATE TABLE IF NOT EXISTS submissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            kind TEXT NOT NULL,
            email TEXT,
            payload TEXT NOT NULL,
            ip_hash TEXT,
            created_at TEXT NOT NULL
          )`,
        )
        .run();
      await db
        .prepare(
          `CREATE INDEX IF NOT EXISTS idx_submissions_ip ON submissions (ip_hash, created_at)`,
        )
        .run();
      await db
        .prepare(
          `CREATE INDEX IF NOT EXISTS idx_submissions_email ON submissions (email, created_at)`,
        )
        .run();
    },
    async countIpSince(ipHash, sinceIso) {
      const row = await db
        .prepare(`SELECT COUNT(*) AS n FROM submissions WHERE ip_hash = ? AND created_at >= ?`)
        .bind(ipHash, sinceIso)
        .first();
      return Number(row?.n || 0);
    },
    async countEmailSince(email, sinceIso) {
      const row = await db
        .prepare(`SELECT COUNT(*) AS n FROM submissions WHERE lower(email) = ? AND created_at >= ?`)
        .bind(email, sinceIso)
        .first();
      return Number(row?.n || 0);
    },
    async insert(row) {
      await db
        .prepare(
          `INSERT INTO submissions (kind, email, payload, ip_hash, created_at) VALUES (?, ?, ?, ?, ?)`,
        )
        .bind(row.kind, row.email, row.payload, row.ipHash, row.createdAt)
        .run();
    },
  };
}

export async function handleForm(request, store, now = new Date()) {
  if (request.method !== "POST") {
    return json({ ok: false, error: "Method not allowed." }, 405);
  }
  if (!originAllowed(request)) {
    return json({ ok: false, error: "This form only accepts submissions from talkaph.com." }, 403);
  }
  const type = request.headers.get("content-type") || "";
  if (!type.toLowerCase().includes("application/json")) {
    return json({ ok: false, error: "Send JSON." }, 415);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "That submission is too long." }, 413);
  }

  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Send JSON." }, 400);
  }
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return json({ ok: false, error: "Send JSON." }, 400);
  }

  if (clean(input.company, 200) || clean(input.hp_field, 200)) {
    return json({ ok: true });
  }

  const parsed = validate(input);
  if (parsed.error) {
    return json({ ok: false, error: parsed.error }, 400);
  }

  const createdAt = now.toISOString();
  const ipHash = await hashIp(clientIp(request));
  const hourAgo = new Date(now.getTime() - 60 * 60 * 1000).toISOString();
  const dayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();

  try {
    await store.ensure();
    const ipCount = await store.countIpSince(ipHash, hourAgo);
    if (ipCount >= MAX_IP_PER_HOUR) {
      return json({ ok: false, error: "Too many submissions. Please try again later." }, 429);
    }
    if (parsed.value.email) {
      const emailCount = await store.countEmailSince(parsed.value.email, dayAgo);
      if (emailCount >= MAX_EMAIL_PER_DAY) {
        return json({ ok: false, error: "Too many submissions. Please try again later." }, 429);
      }
    }
    await store.insert({
      kind: parsed.value.kind,
      email: parsed.value.email,
      payload: JSON.stringify(parsed.value.payload),
      ipHash,
      createdAt,
    });
  } catch {
    return json({ ok: false, error: "Something went wrong. Please try again." }, 500);
  }

  return json({ ok: true });
}
