-- 0001_contact_messages — the site's contact form storage.
-- Table and shape follow owner-accounts.md (D1 bound as DB): id TEXT PRIMARY
-- KEY, path TEXT, payload TEXT (a JSON object: email, message, page_path,
-- step_ref and any other field the form has), created_at TEXT (ISO time).
-- The backend contract's index on created_at comes with it.
CREATE TABLE IF NOT EXISTS shipsite_contact_messages (
  id TEXT PRIMARY KEY,
  path TEXT,
  payload TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_contact_created_at ON shipsite_contact_messages (created_at);
