-- Apply once, after the D1 database exists:
--   npx wrangler d1 execute talkaph-forms --remote --file=schema/forms.sql
-- The Worker also runs these statements on the first form submission.

CREATE TABLE IF NOT EXISTS submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL,
  email TEXT,
  payload TEXT NOT NULL,
  ip_hash TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_submissions_ip ON submissions (ip_hash, created_at);
CREATE INDEX IF NOT EXISTS idx_submissions_email ON submissions (email, created_at);
