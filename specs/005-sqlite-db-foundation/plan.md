# Implementation Plan: SQLite Database Foundation

**Branch**: `005-sqlite-db-foundation` | **Date**: 2026-02-21 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/005-sqlite-db-foundation/spec.md`

## Summary

Set up the SQLite data layer using `better-sqlite3` with a migration runner, schema DDL, seed data, and a reusable many-to-many helper. The migration runner auto-executes on app startup and is also available via a standalone CLI command. Each migration runs in its own transaction for atomicity. The 22 categories and 6 offense types are seeded via a migration file (auto-applied), while optional sample resources live in `db/seed/` for manual dev use.

## Technical Context

**Language/Version**: JavaScript ES6+ modules, Node.js (current LTS)
**Primary Dependencies**: `better-sqlite3` (new), Next.js 16.1.6 (existing)
**Storage**: SQLite via `better-sqlite3`, database file at `db/resource-hub.db`
**Testing**: Manual verification via CLI scripts and PRAGMA queries (no test framework in scope)
**Target Platform**: Local dev + Vercel deployment
**Project Type**: Web application (Next.js monolith in `app/`)
**Performance Goals**: Database setup < 2 seconds
**Constraints**: No ORM, no query builder, raw SQL only, ES modules only, no TypeScript
**Scale/Scope**: Single-user MVP, 11 tables, ~30 seed rows

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Pure JavaScript | PASS | All code is ES6+ modules, no TypeScript |
| II. SQLite Direct | PASS | `better-sqlite3` with raw SQL, `PRAGMA foreign_keys = ON`, plain `.sql` migrations |
| III. Single Deployment | PASS | DB module lives in `app/src/lib/db/`, CLI scripts use same module |
| IV. n8n Automation | N/A | No AI/automation in this feature |
| V. Lean Code | PASS | Minimal files, functions under 70 lines |
| VI. Safe Data | PASS | Junction tables for multi-value fields, 22 fixed categories in lookup table |

All gates pass. No violations.

## Project Structure

### Documentation (this feature)

```text
specs/005-sqlite-db-foundation/
├── plan.md              # This file
├── spec.md              # Feature specification
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (N/A — no API endpoints in this feature)
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
app/
├── src/
│   ├── lib/
│   │   └── db/
│   │       ├── index.js       # Database connection singleton
│   │       ├── migrate.js     # Migration runner (reads db/migrations/*.sql)
│   │       └── helpers.js     # setManyToMany helper
│   └── app/
│       └── ...                # (existing Next.js pages)

db/
├── migrations/
│   ├── 001_schema.sql         # Full DDL: all 11 tables + indexes
│   └── 002_seed_data.sql      # Categories (22) + offense types (6) inserts
├── seed/
│   └── sample-resources.sql   # Optional sample resources for dev/testing
└── resource-hub.db            # SQLite database file (gitignored)

scripts/
├── migrate.js                 # CLI entry: node scripts/migrate.js
└── seed.js                    # CLI entry: node scripts/seed.js
```

**Structure Decision**: Database connection and helpers live in `app/src/lib/db/` (consumed by Next.js route handlers). Migration SQL files live in `db/migrations/` at repo root (per CLAUDE.md project structure). CLI scripts in `scripts/` at repo root provide standalone `npm run` commands. The DB file (`db/resource-hub.db`) is gitignored.

## File Inventory

| # | File | Action | Purpose |
|---|------|--------|---------|
| 1 | `app/src/lib/db/index.js` | Create | Singleton DB connection, `PRAGMA foreign_keys = ON`, auto-runs migrations on first import |
| 2 | `app/src/lib/db/migrate.js` | Create | Migration runner: reads `db/migrations/*.sql`, tracks applied in `_migrations` table, executes pending in transactions |
| 3 | `app/src/lib/db/helpers.js` | Create | `setManyToMany()` reusable helper for junction table writes |
| 4 | `db/migrations/001_schema.sql` | Create | Full DDL: 2 lookup + 5 core + 4 junction tables + indexes |
| 5 | `db/migrations/002_seed_data.sql` | Create | INSERT 22 categories + 6 offense types (idempotent via INSERT OR IGNORE) |
| 6 | `db/seed/sample-resources.sql` | Create | Optional sample resources + junction rows for dev/testing |
| 7 | `scripts/migrate.js` | Create | CLI entry point for `npm run db:migrate` |
| 8 | `scripts/seed.js` | Create | CLI entry point for `npm run db:seed` |
| 9 | `app/package.json` | Edit | Add `db:migrate` and `db:seed` scripts |
| 10 | `.gitignore` | Edit | Add `db/*.db` to ignore SQLite database files |

## Design Decisions

### D1: Seed data in migration vs. separate seed files

**Decision**: Required seed data (22 categories, 6 offense types) goes in `002_seed_data.sql` as a migration. Optional sample resources go in `db/seed/sample-resources.sql`.

**Rationale**: The spec requires categories and offense types to auto-populate on startup (FR-009, FR-010). Making them a tracked migration ensures they run automatically and only once. Sample resources are dev-only and don't need auto-run behavior.

**Idempotency**: Use `INSERT OR IGNORE` so the seed migration is safe even if data somehow already exists.

### D2: Migration tracking mechanism

**Decision**: The migration runner creates a `_migrations` table in the same database to track applied migration filenames and timestamps.

**Rationale**: Self-contained, no external state. The `_migrations` table is created automatically if it doesn't exist (before the first migration runs). Uses the filename as the unique key.

### D3: Auto-run on startup via module import

**Decision**: `lib/db/index.js` runs migrations on first import (module-level side effect). When any route handler imports `db`, migrations are checked and applied if needed.

**Rationale**: Ensures the database is always ready. Since `better-sqlite3` is synchronous and module evaluation is synchronous in Node.js, this works cleanly with no async complexity. The singleton pattern means migrations run exactly once per process.

### D4: Database file location

**Decision**: `db/resource-hub.db` (repo root `db/` directory).

**Rationale**: Matches CLAUDE.md project structure. The `db/` directory already exists with `migrations/` and `seed/` subdirs. Keeping the DB file alongside its SQL files is intuitive.

### D5: CLI scripts use same connection module

**Decision**: `scripts/migrate.js` and `scripts/seed.js` import from `app/src/lib/db/` using relative paths.

**Rationale**: Single source of truth for DB configuration. CLI scripts are thin wrappers that call the same functions used at runtime.

## Module Design

### `app/src/lib/db/index.js`

```
Exports: db (Database instance)
Behavior:
  1. Resolve DB path to db/resource-hub.db (relative to repo root)
  2. Create parent directory if missing (fs.mkdirSync recursive)
  3. Open better-sqlite3 connection
  4. Set PRAGMA foreign_keys = ON
  5. Run migrate() to apply pending migrations
  6. Export singleton db instance
```

### `app/src/lib/db/migrate.js`

```
Exports: migrate(db)
Behavior:
  1. Ensure _migrations table exists (CREATE TABLE IF NOT EXISTS)
  2. Read db/migrations/*.sql files, sorted alphabetically
  3. Query _migrations for already-applied filenames
  4. For each pending migration file:
     a. Read file contents
     b. Skip if empty
     c. Begin transaction
     d. Execute SQL (db.exec)
     e. Record filename + timestamp in _migrations
     f. Commit transaction
     g. On error: rollback, log error with filename, throw
  5. Log summary: N migrations applied
```

### `app/src/lib/db/helpers.js`

```
Exports: setManyToMany(db, table, parentCol, childCol, parentId, childIds)
Behavior:
  1. Prepare DELETE statement for parentCol = ?
  2. Prepare INSERT statement for (parentCol, childCol)
  3. Wrap in db.transaction:
     a. Delete existing rows for parentId
     b. Insert new rows for each childId
```

## Complexity Tracking

> No constitution violations. Table not needed.
