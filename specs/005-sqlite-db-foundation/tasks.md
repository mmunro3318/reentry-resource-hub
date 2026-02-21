# Tasks: SQLite Database Foundation

**Input**: Design documents from `/specs/005-sqlite-db-foundation/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, quickstart.md

**Tests**: Not requested. No test tasks included.

**Organization**: Tasks are grouped by user story. Due to tight coupling in this infrastructure feature, user stories have sequential dependencies (US4 → US3 → US1 → US2).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install dependencies, configure project for SQLite support

- [x] T001 Install `better-sqlite3` as a dependency in `app/package.json`
- [x] T002 Add `db/*.db` pattern to `.gitignore` to exclude SQLite database files from version control

---

## Phase 2: User Story 4 - Database Connection Module (Priority: P2) — Foundational

**Goal**: Provide a singleton database connection with PRAGMA foreign_keys = ON that all other modules consume

**Independent Test**: Import the connection module and verify `PRAGMA foreign_keys` returns 1

**Why first**: Although P2 priority, this module is the prerequisite for all other stories. The migration runner, schema, and seed data all depend on a working connection.

### Implementation for User Story 4

- [x] T003 [US4] Create database connection singleton in `app/src/lib/db/index.js` — resolve DB path to `db/resource-hub.db` relative to repo root using `import.meta.url`, create parent directory if missing via `fs.mkdirSync`, open `better-sqlite3` connection, set `PRAGMA foreign_keys = ON`, call `migrate(db)` from `./migrate.js`, export `db` instance

**Checkpoint**: Importing `app/src/lib/db/index.js` opens (or creates) `db/resource-hub.db` with foreign keys enabled. Blocked on T004 for migration runner — implement T004 first, then finalize T003's import of `migrate`.

---

## Phase 3: User Story 3 - Migration Runner (Priority: P1)

**Goal**: Execute plain SQL migration files from `db/migrations/` in alphabetical order, track applied migrations, run each in its own transaction

**Independent Test**: Place numbered SQL files in `db/migrations/`, run the migration runner, verify each was applied in order and recorded in `_migrations` table

### Implementation for User Story 3

- [x] T004 [US3] Create migration runner in `app/src/lib/db/migrate.js` — export `migrate(db)` function that: (1) creates `_migrations` tracking table if not exists, (2) reads `db/migrations/*.sql` sorted alphabetically, (3) queries `_migrations` for already-applied filenames, (4) for each pending file: read contents, skip if empty, wrap in `db.transaction()`, execute via `db.exec()`, record filename + timestamp in `_migrations`, (5) on error: rollback, log filename + error detail, throw to halt subsequent migrations, (6) log summary of N migrations applied

**Checkpoint**: `migrate(db)` can be called with a `better-sqlite3` database instance and processes any `.sql` files in `db/migrations/`. The `_migrations` table tracks what has been applied.

---

## Phase 4: User Story 1 - Database Schema (Priority: P1) 🎯 MVP

**Goal**: Create all 11 tables (2 lookup, 5 core, 4 junction) with correct columns, constraints, foreign keys, and indexes

**Independent Test**: Run migration runner, then query `sqlite_master` to verify all 11 tables exist with correct column definitions

### Implementation for User Story 1

- [x] T005 [US1] Create schema migration in `db/migrations/001_schema.sql` — full DDL per `docs/schema-design-doc.md`: lookup tables (`categories`, `offense_types`), core tables (`resources` with 20 columns, `pending_resources` with 11 columns, `clients` with 13 columns, `referrals` with 7 columns + FK constraints, `validation_logs` with 7 columns + FK constraints), junction tables (`resource_categories`, `resource_offense_restrictions`, `pending_resource_categories`, `client_needs` — all with composite PKs and FK constraints with ON DELETE CASCADE). **Must also include all 9 indexes per FR-011**: `idx_resources_status`, `idx_resources_city`, `idx_resources_source`, `idx_pending_resources_discovered`, `idx_pending_resources_search_type`, `idx_referrals_client`, `idx_referrals_resource`, `idx_validation_logs_resource`, `idx_validation_logs_date`

**Checkpoint**: Running `npm run db:migrate` (once T007 exists) or importing `db` creates all 11 tables. Foreign key constraints are enforced. Verify all 9 indexes are present via `SELECT name FROM sqlite_master WHERE type='index' AND name LIKE 'idx_%'`.

---

## Phase 5: User Story 2 - Seed Data Population (Priority: P1)

**Goal**: Populate categories (22 entries) and offense_types (6 entries) lookup tables with required reference data

**Independent Test**: After migrations run, query `SELECT COUNT(*) FROM categories` (expect 22) and `SELECT COUNT(*) FROM offense_types` (expect 6)

### Implementation for User Story 2

- [x] T006 [US2] Create seed data migration in `db/migrations/002_seed_data.sql` — use `INSERT OR IGNORE` for idempotency: insert all 22 categories with name and description per `docs/schema-design-doc.md` (Housing, Shelters, Basic Needs & Supplies, Food, IDs & Documents, Healthcare, Mental Health, Substance Use & Recovery, Education & Financial Aid, Employment Readiness, Jobs, Legal, Transportation, Benefits & Entitlements, Childcare & Family, Financial Services, Technology Access, Faith & Community, Domestic Violence, Veterans Services, Sex Offense Services, Reentry Programs), and all 6 offense types (sex_offense, violent_offense, arson, drug_offense, dv_offense, felony)

**Checkpoint**: All 22 categories and 6 offense types are queryable. Running migrations again does not duplicate data.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: CLI scripts, helpers, sample data, and package.json updates

- [x] T007 [P] Create CLI migration script in `scripts/migrate.js` — thin wrapper that imports `db` from `../app/src/lib/db/index.js` (which triggers auto-migration on import), logs completion, and exits. This enables `npm run db:migrate` as a standalone command.
- [x] T008 [P] Create CLI seed script in `scripts/seed.js` — imports `db` from `../app/src/lib/db/index.js`, reads `db/seed/sample-resources.sql`, executes it via `db.exec()`, logs summary. This enables `npm run db:seed` for loading optional dev data.
- [x] T009 [P] Create `setManyToMany` helper in `app/src/lib/db/helpers.js` — export function `setManyToMany(db, table, parentCol, childCol, parentId, childIds)` that prepares DELETE + INSERT statements and wraps them in `db.transaction()` per `docs/schema-design-doc.md` key query patterns section
- [x] T010 [P] Create sample resources seed file in `db/seed/sample-resources.sql` — insert 3-5 sample resources with varied categories, locations, and statuses; include junction table rows for `resource_categories` linking sample resources to seeded categories
- [x] T011 Add `db:migrate` and `db:seed` scripts to `app/package.json` — `"db:migrate": "node ../scripts/migrate.js"` and `"db:seed": "node ../scripts/seed.js"`
- [x] T012 Verify end-to-end: delete `db/resource-hub.db` if it exists, run `npm run db:migrate` from `app/`, confirm all 11 tables + 9 indexes + 22 categories + 6 offense types are present, verify setup completes in under 2 seconds (SC-005), then run `npm run db:seed` and confirm sample resources are inserted

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **US4 Connection Module (Phase 2)**: Depends on Setup (T001)
- **US3 Migration Runner (Phase 3)**: Depends on US4 (T003)
- **US1 Schema (Phase 4)**: Depends on US3 (T004)
- **US2 Seed Data (Phase 5)**: Depends on US1 (T005 — tables must exist for inserts)
- **Polish (Phase 6)**: Depends on all previous phases

### User Story Dependencies

```
US4 (Connection) → US3 (Migration Runner) → US1 (Schema) → US2 (Seed Data)
```

Note: These stories have sequential dependencies because they form layers of the same infrastructure. US4 provides the connection, US3 provides the runner, US1 provides the tables, US2 populates them.

### Within Each User Story

- Each story is a single task (one file per story) since this is infrastructure code
- No model/service/endpoint decomposition needed — this is a data layer feature

### Parallel Opportunities

- T001 and T002 (Setup) can run in parallel
- T007, T008, T009, T010 (Polish) can all run in parallel with each other
- T011 depends on T007 and T008 (scripts must exist before adding npm commands)
- T012 depends on everything (end-to-end verification)

---

## Parallel Example: Phase 6 (Polish)

```bash
# Launch all Polish tasks in parallel (different files):
Task: "Create CLI migration script in scripts/migrate.js"         # T007
Task: "Create CLI seed script in scripts/seed.js"                 # T008
Task: "Create setManyToMany helper in app/src/lib/db/helpers.js"  # T009
Task: "Create sample resources seed in db/seed/sample-resources.sql" # T010

# Then sequentially:
Task: "Add npm scripts to app/package.json"                       # T011
Task: "End-to-end verification"                                   # T012
```

---

## Implementation Strategy

### MVP First (Phases 1–5)

1. Complete Phase 1: Setup (install dependency, gitignore)
2. Complete Phase 2: US4 connection module
3. Complete Phase 3: US3 migration runner
4. Complete Phase 4: US1 schema DDL
5. Complete Phase 5: US2 seed data
6. **STOP and VALIDATE**: Import `db`, verify 11 tables + 28 seed rows exist, foreign keys enforced

### Full Delivery

1. Complete MVP (Phases 1–5)
2. Complete Phase 6: CLI scripts, helpers, sample data
3. Run end-to-end verification (T012)
4. Commit and proceed to next feature (Resource CRUD)

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- This feature is purely infrastructure — no UI, no API endpoints
- The core deliverable (Phases 1–5) is 6 tasks total
- Commit after each phase for clean git history
- The `_migrations` table is internal to the runner and not counted in the "11 tables" schema count
- **Deferred**: SC-006 (query pattern support) is validated when consuming features (Resource CRUD, Client Management) are built — no task needed in this feature
