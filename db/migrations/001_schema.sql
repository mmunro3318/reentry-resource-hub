-- ============================================================
-- LOOKUP TABLES
-- ============================================================

CREATE TABLE categories (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  description TEXT
);

CREATE TABLE offense_types (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  description TEXT
);

-- ============================================================
-- RESOURCES
-- ============================================================

CREATE TABLE resources (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  org_name TEXT NOT NULL,
  description TEXT,
  website_url TEXT,
  phone TEXT,
  email TEXT,
  address TEXT,
  city TEXT,
  county TEXT DEFAULT 'King',
  state TEXT DEFAULT 'WA',
  eligibility_notes TEXT,
  gender_restriction TEXT DEFAULT 'any',
  age_min INTEGER,
  age_max INTEGER,
  status TEXT DEFAULT 'active',
  source TEXT DEFAULT 'manual',
  confidence_score INTEGER,
  last_verified TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- ============================================================
-- PENDING RESOURCES (AI Discovery Inbox)
-- ============================================================

CREATE TABLE pending_resources (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  org_name TEXT,
  description TEXT,
  website_url TEXT,
  phone TEXT,
  email TEXT,
  address TEXT,
  confidence_score INTEGER,
  search_type TEXT DEFAULT 'discovery',
  raw_data TEXT,
  discovered_at TEXT DEFAULT (datetime('now'))
);

-- ============================================================
-- CLIENTS
-- ============================================================

CREATE TABLE clients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  dob TEXT,
  gender TEXT,
  phone TEXT,
  email TEXT,
  zip_code TEXT,
  housing_status TEXT,
  offense_type TEXT,
  release_date TEXT,
  notes TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- ============================================================
-- REFERRALS
-- ============================================================

CREATE TABLE referrals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  client_id INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  resource_id INTEGER NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  referred_date TEXT DEFAULT (date('now')),
  status TEXT DEFAULT 'referred',
  notes TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

-- ============================================================
-- VALIDATION LOGS
-- ============================================================

CREATE TABLE validation_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  resource_id INTEGER NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  check_date TEXT DEFAULT (datetime('now')),
  status_code INTEGER,
  is_valid INTEGER DEFAULT 0,
  error_message TEXT,
  attempted_fix TEXT
);

-- ============================================================
-- JUNCTION TABLES (multi-value relationships)
-- ============================================================

CREATE TABLE resource_categories (
  resource_id INTEGER NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  PRIMARY KEY (resource_id, category_id)
);

CREATE TABLE resource_offense_restrictions (
  resource_id INTEGER NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  offense_type_id INTEGER NOT NULL REFERENCES offense_types(id),
  PRIMARY KEY (resource_id, offense_type_id)
);

CREATE TABLE pending_resource_categories (
  pending_resource_id INTEGER NOT NULL REFERENCES pending_resources(id) ON DELETE CASCADE,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  PRIMARY KEY (pending_resource_id, category_id)
);

CREATE TABLE client_needs (
  client_id INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  PRIMARY KEY (client_id, category_id)
);

-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX idx_resources_status ON resources(status);
CREATE INDEX idx_resources_city ON resources(city);
CREATE INDEX idx_resources_source ON resources(source);
CREATE INDEX idx_pending_resources_discovered ON pending_resources(discovered_at);
CREATE INDEX idx_pending_resources_search_type ON pending_resources(search_type);
CREATE INDEX idx_referrals_client ON referrals(client_id);
CREATE INDEX idx_referrals_resource ON referrals(resource_id);
CREATE INDEX idx_validation_logs_resource ON validation_logs(resource_id);
CREATE INDEX idx_validation_logs_date ON validation_logs(check_date);
