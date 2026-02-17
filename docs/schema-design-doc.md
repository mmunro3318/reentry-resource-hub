# Database Schema Design Document

**Version:** 0.1 (MVP)
**Date:** February 17, 2026

---

## 1. Design Decisions

### SQLite Multi-Value Strategy: Junction Tables

After evaluating three approaches (comma-separated strings, JSON arrays, junction tables), **junction tables** are the recommended pattern for all multi-value fields. Key reasons:

1. **Client-to-resource matching** — the core feature of the app. A peer support specialist needs to find resources matching a client's needs. Junction tables make this a natural, index-backed JOIN rather than a cross-join of `json_each()` calls.
2. **Fixed category set** — the ~22 categories are a known, stable taxonomy, not free-form tags. A lookup table is the natural home for them and becomes the single source of truth (queryable via `GET /api/categories`).
3. **Data integrity** — offense restrictions are safety-critical. A typo in a JSON array (`"no_sex_offences"`) would silently break eligibility filtering. Foreign keys prevent this.
4. **Read complexity is mitigated** — SQLite's `json_group_array()` collapses junction table rows back into JSON arrays on read, so the API response shape is identical to a flat JSON design.

### What This Means in Practice

- **Writes** use a reusable helper that deletes old mappings and inserts new ones in a transaction (~15 lines, written once).
- **Reads** use `LEFT JOIN` + `GROUP BY` + `json_group_array()` to return categories as `["Housing", "Legal"]` in API responses.
- The frontend never needs to know the data is normalized.

---

## 2. Resource Categories (Final Set — 22 Categories)

Revised from the original 20 after auditing for gaps, overlaps, and reentry-specific needs.

| # | Category | Description | Change from Original |
|---|----------|-------------|---------------------|
| 1 | Housing | Transitional housing, permanent supportive housing, rent assistance, housing navigation | Kept |
| 2 | Shelters | Emergency shelters, warming centers, safe parking, overnight beds | Kept |
| 3 | Basic Needs & Supplies | Clothing, hygiene products, household supplies, mail services, laundry | Consolidated *Clothes/Supplies* + *Hygiene* |
| 4 | Food | Food banks, meal programs, SNAP/EBT enrollment, community kitchens | Kept |
| 5 | IDs & Documents | State ID, birth certificate, Social Security card, DD-214, name change | **New** — first barrier for most reentrants |
| 6 | Healthcare | Medical clinics, dental care, vision, prescriptions, health insurance enrollment | Consolidated *Medical* + *Dental* |
| 7 | Mental Health | Counseling, psychiatric services, crisis lines, trauma-informed care, anger management | Kept |
| 8 | Substance Use & Recovery | Detox, MAT (Suboxone/methadone), inpatient/outpatient, sober housing, AA/NA | **New** — split from ambiguous *Treatment* |
| 9 | Education & Financial Aid | GED, college enrollment, vocational school, scholarships, Pell Grant reinstatement | Consolidated *Education* + *Grants/Scholarships* |
| 10 | Employment Readiness | Job training, resume building, interview prep, certifications, work skills | Consolidated *Trainings* + *Resume/Work Skills* |
| 11 | Jobs | Job boards, fair-chance employers, temp agencies, day labor, direct hire, volunteer opportunities | Kept (absorbs *Volunteer*) |
| 12 | Legal | Public defenders, civil legal aid, family law, record expungement/vacation | Kept (expanded scope) |
| 13 | Transportation | Bus passes, ORCA cards, ride programs, bicycle programs, driver's license reinstatement | Consolidated *Transportation* + *Driver's License* |
| 14 | Benefits & Entitlements | SSI/SSDI, TANF, Apple Health, General Assistance, disability benefits | Renamed from *Benefits* |
| 15 | Childcare & Family | Childcare assistance, parenting classes, family reunification, custody resources | Expanded from *Childcare* |
| 16 | Financial Services | Bank accounts, credit repair, financial literacy, tax prep, budgeting programs | **New** — unbanked/no credit is a major barrier |
| 17 | Technology Access | Free phones (Lifeline), internet assistance (ACP), computer labs, digital literacy | **New** — prerequisite for job search and compliance |
| 18 | Faith & Community | Church-based programs, peer support groups, mentoring, community centers | **New** — major service providers in King County |
| 19 | Domestic Violence | DV shelters, safety planning, protective orders, survivor support, intervention programs | **New** — court-mandated and survivor-side |
| 20 | Veterans Services | VA healthcare, SSVF housing, Veterans Treatment Court, vet-specific employment | **New** — distinct funding/eligibility streams |
| 21 | Sex Offense Services | SORNA compliance, approved housing, specialized treatment, registration support | **New** — unique restrictions require dedicated resources |
| 22 | Reentry Programs | Reentry navigators, supervision compliance, court-ordered classes, transition planning | **New** — catch-all for reentry coordination |

**Summary of changes:** 6 original categories consolidated into 3, *Treatment* removed as standalone (split across Mental Health and Substance Use & Recovery), *Volunteer* absorbed into Jobs, 7 new categories added covering critical gaps.

---

## 3. Offense Restriction Types

Stored in an `offense_types` lookup table. Used for eligibility filtering — resources can exclude certain offense types, and clients have an offense type on record.

| Name | Description |
|------|-------------|
| `sex_offense` | Sex offense conviction |
| `violent_offense` | Violent crime conviction |
| `arson` | Arson conviction |
| `drug_offense` | Drug-related conviction |
| `dv_offense` | Domestic violence conviction |
| `felony` | Any felony conviction |

Resources use these as *restrictions* (e.g., "this resource does NOT accept sex_offense"). Clients store their offense type for matching.

---

## 4. Complete Schema (SQLite DDL)

### Core Tables

```sql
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
  gender_restriction TEXT DEFAULT 'any',  -- 'any', 'male', 'female', 'nonbinary'
  age_min INTEGER,
  age_max INTEGER,
  status TEXT DEFAULT 'active',           -- 'active', 'needs_review', 'archived'
  source TEXT DEFAULT 'manual',           -- 'manual', 'ai_discovered'
  confidence_score INTEGER,               -- 0-100 for AI-discovered; NULL for manual
  last_verified TEXT,                     -- ISO 8601 timestamp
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
  confidence_score INTEGER,               -- 0-100 from LLM extraction
  search_type TEXT DEFAULT 'discovery',   -- 'discovery' or 'deep_search'
  raw_data TEXT,                          -- JSON blob of scraped metadata
  discovered_at TEXT DEFAULT (datetime('now'))
);

-- ============================================================
-- CLIENTS
-- ============================================================

CREATE TABLE clients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  dob TEXT,                               -- ISO 8601 date
  gender TEXT,
  phone TEXT,
  email TEXT,
  zip_code TEXT,
  housing_status TEXT,                    -- 'homeless', 'sheltered', 'housed'
  offense_type TEXT,                      -- free text for now; used in matching
  release_date TEXT,                      -- ISO 8601 date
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
  status TEXT DEFAULT 'referred',         -- 'referred', 'applied', 'accepted', 'denied', 'no_response'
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
  is_valid INTEGER DEFAULT 0,             -- 0 = false, 1 = true (SQLite boolean)
  error_message TEXT,
  attempted_fix TEXT                      -- AI-suggested replacement URL, if any
);
```

### Junction Tables

```sql
-- ============================================================
-- JUNCTION TABLES (multi-value relationships)
-- ============================================================

-- Resource ↔ Category (many-to-many)
CREATE TABLE resource_categories (
  resource_id INTEGER NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  PRIMARY KEY (resource_id, category_id)
);

-- Resource ↔ Offense Restriction (many-to-many)
CREATE TABLE resource_offense_restrictions (
  resource_id INTEGER NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  offense_type_id INTEGER NOT NULL REFERENCES offense_types(id),
  PRIMARY KEY (resource_id, offense_type_id)
);

-- Pending Resource ↔ Category (many-to-many)
CREATE TABLE pending_resource_categories (
  pending_resource_id INTEGER NOT NULL REFERENCES pending_resources(id) ON DELETE CASCADE,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  PRIMARY KEY (pending_resource_id, category_id)
);

-- Client ↔ Needs (many-to-many, shares categories table)
CREATE TABLE client_needs (
  client_id INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  PRIMARY KEY (client_id, category_id)
);
```

### Indexes

```sql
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
```

### Seed Data

```sql
-- ============================================================
-- SEED: Categories
-- ============================================================

INSERT INTO categories (name, description) VALUES
  ('Housing', 'Transitional housing, permanent supportive housing, rent assistance'),
  ('Shelters', 'Emergency shelters, warming centers, safe parking, overnight beds'),
  ('Basic Needs & Supplies', 'Clothing, hygiene products, household supplies, laundry'),
  ('Food', 'Food banks, meal programs, SNAP/EBT enrollment, community kitchens'),
  ('IDs & Documents', 'State ID, birth certificate, Social Security card, DD-214'),
  ('Healthcare', 'Medical clinics, dental, vision, prescriptions, health insurance'),
  ('Mental Health', 'Counseling, psychiatric services, crisis lines, trauma-informed care'),
  ('Substance Use & Recovery', 'Detox, MAT, inpatient/outpatient, sober housing, AA/NA'),
  ('Education & Financial Aid', 'GED, college, vocational school, scholarships, Pell Grants'),
  ('Employment Readiness', 'Job training, resume building, interview prep, certifications'),
  ('Jobs', 'Job boards, fair-chance employers, temp agencies, day labor, volunteer opportunities'),
  ('Legal', 'Public defenders, civil legal aid, record expungement/vacation'),
  ('Transportation', 'Bus passes, ORCA cards, ride programs, driver''s license reinstatement'),
  ('Benefits & Entitlements', 'SSI/SSDI, TANF, Apple Health, General Assistance'),
  ('Childcare & Family', 'Childcare assistance, parenting classes, family reunification'),
  ('Financial Services', 'Bank accounts, credit repair, financial literacy, tax prep'),
  ('Technology Access', 'Free phones (Lifeline), internet assistance, computer labs'),
  ('Faith & Community', 'Church-based programs, peer support groups, mentoring'),
  ('Domestic Violence', 'DV shelters, safety planning, protective orders, intervention'),
  ('Veterans Services', 'VA healthcare, SSVF housing, Veterans Treatment Court'),
  ('Sex Offense Services', 'SORNA compliance, approved housing, specialized treatment'),
  ('Reentry Programs', 'Reentry navigators, supervision compliance, transition planning');

-- ============================================================
-- SEED: Offense Types
-- ============================================================

INSERT INTO offense_types (name, description) VALUES
  ('sex_offense', 'Sex offense conviction'),
  ('violent_offense', 'Violent crime conviction'),
  ('arson', 'Arson conviction'),
  ('drug_offense', 'Drug-related conviction'),
  ('dv_offense', 'Domestic violence conviction'),
  ('felony', 'Any felony conviction');
```

---

## 5. Key Query Patterns

### Read resources with categories as JSON array

```sql
SELECT
  r.*,
  COALESCE(json_group_array(DISTINCT c.name) FILTER (WHERE c.name IS NOT NULL), '[]') AS categories,
  COALESCE(json_group_array(DISTINCT ot.name) FILTER (WHERE ot.name IS NOT NULL), '[]') AS offense_restrictions
FROM resources r
LEFT JOIN resource_categories rc ON r.id = rc.resource_id
LEFT JOIN categories c ON rc.category_id = c.id
LEFT JOIN resource_offense_restrictions ror ON r.id = ror.resource_id
LEFT JOIN offense_types ot ON ror.offense_type_id = ot.id
GROUP BY r.id;
```

### Filter resources by category

```sql
-- Resources tagged with BOTH Housing AND Legal
SELECT r.* FROM resources r
JOIN resource_categories rc ON r.id = rc.resource_id
JOIN categories c ON rc.category_id = c.id
WHERE c.name IN ('Housing', 'Legal')
  AND r.status = 'active'
GROUP BY r.id
HAVING COUNT(DISTINCT c.name) = 2;
```

### Match resources to client needs (ranked by overlap)

```sql
SELECT r.*, COUNT(*) AS match_count
FROM resources r
JOIN resource_categories rc ON r.id = rc.resource_id
JOIN client_needs cn ON rc.category_id = cn.category_id
WHERE cn.client_id = ?
  AND r.status = 'active'
GROUP BY r.id
ORDER BY match_count DESC;
```

### Reusable many-to-many write helper (Node.js)

```javascript
// lib/db/helpers.js
export function setManyToMany(db, table, parentCol, childCol, parentId, childIds) {
  const del = db.prepare(`DELETE FROM ${table} WHERE ${parentCol} = ?`);
  const ins = db.prepare(`INSERT INTO ${table} (${parentCol}, ${childCol}) VALUES (?, ?)`);
  const sync = db.transaction((pid, cids) => {
    del.run(pid);
    for (const cid of cids) ins.run(pid, cid);
  });
  sync(parentId, childIds);
}
```

---

## 6. Table Summary

| Table | Type | Columns | Purpose |
|-------|------|---------|---------|
| `categories` | Lookup | 3 | Fixed set of 22 resource categories |
| `offense_types` | Lookup | 3 | Fixed set of offense restriction types |
| `resources` | Core | 20 | Verified resource catalog |
| `pending_resources` | Core | 11 | AI discovery inbox |
| `clients` | Core | 13 | Client profiles |
| `referrals` | Core | 7 | Client-to-resource referral log |
| `validation_logs` | Core | 7 | Link validation audit trail |
| `resource_categories` | Junction | 2 | Resource ↔ Category |
| `resource_offense_restrictions` | Junction | 2 | Resource ↔ Offense restriction |
| `pending_resource_categories` | Junction | 2 | Pending resource ↔ Category |
| `client_needs` | Junction | 2 | Client ↔ Category (needs) |

**Total: 11 tables** (5 core + 2 lookup + 4 junction)

---

## 7. Notes & Future Considerations

- **Timestamps are TEXT (ISO 8601)** — SQLite has no native datetime type. Store as `'2026-02-17T12:00:00Z'`, use `datetime()` functions for comparison.
- **Booleans are INTEGER** — SQLite convention: 0 = false, 1 = true.
- **IDs are INTEGER AUTOINCREMENT** — simpler than UUIDs for SQLite. If we need UUIDs later (e.g., for n8n dedup), we can add a `uuid TEXT UNIQUE` column.
- **`pending_resources.search_type`** — distinguishes weekly discovery from manual deep search batches, enabling frontend filtering.
- **`pending_resource_categories`** — junction table for pending resources ensures categories are validated even before approval.
- **Soft delete** — resources are archived via `status = 'archived'`, never deleted. Clients and referrals use standard DELETE (cascading).
- **PRAGMA foreign_keys = ON** — must be set per-connection in better-sqlite3 for FK constraints to work.
