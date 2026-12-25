CREATE TABLE IF NOT EXISTS dw_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_name TEXT NOT NULL,
  route_path TEXT NOT NULL,
  locale TEXT NOT NULL,
  meta_json TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_dw_events_name_time ON dw_events(event_name, created_at DESC);

CREATE TABLE IF NOT EXISTS dw_submissions (
  id TEXT PRIMARY KEY,
  tool_slug TEXT NOT NULL,
  tool_name TEXT NOT NULL,
  website TEXT NOT NULL,
  category TEXT NOT NULL,
  summary TEXT NOT NULL,
  pricing_model TEXT NOT NULL,
  starting_price TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  owner_user_id TEXT,
  tier TEXT NOT NULL,
  status TEXT NOT NULL,
  badge_verified INTEGER NOT NULL DEFAULT 0,
  dofollow INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_dw_submissions_status_time ON dw_submissions(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_dw_submissions_owner ON dw_submissions(owner_user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS discovered_cowork_tools (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  website TEXT NOT NULL,
  github_url TEXT NOT NULL,
  description TEXT NOT NULL,
  topic TEXT NOT NULL,
  stars INTEGER NOT NULL,
  license TEXT NOT NULL,
  source_updated_at TEXT NOT NULL,
  status TEXT NOT NULL,
  discovered_at TEXT NOT NULL,
  refreshed_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_discovered_dw_status_stars ON discovered_cowork_tools(status, stars DESC);
