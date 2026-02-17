# Spec Kit Prep Prompts — Phase 1: Foundation

## Overview

**Feature:** Phase 1 — Foundation (Next.js scaffold, SQLite schema, migrations, seed data, shadcn/ui setup)

**Why this is first:** The PDD lists four phases. Phase 1 is the prerequisite for everything else — no API routes or UI can be built without the database, project structure, and component library in place.

**Strategy:** Break Foundation into 5 atomic specs. Each spec produces a small, testable deliverable. Feed them into Spec Kit sequentially. For each spec, run `specify` → review → `plan` → review → `tasks` → `implement`.

---

## Spec 1: Project Structure & Configuration

### Specify Prompt (WHAT to build)

Feed this to `/speckit.specify`:

```
## Feature: Project Structure & Configuration

### User Story
As a developer, I want the project directories and path aliases set up correctly so that all future code has a consistent home and imports resolve cleanly.

### Description
The existing Next.js scaffold needs its directory structure expanded to match the project's target layout. This includes directories for API route handlers, UI components, shared libraries, database utilities, and SQL migration files. The app should display a placeholder landing page confirming the scaffold works.

### Acceptance Criteria
- [ ] `npm run dev` starts without errors
- [ ] Navigating to localhost:3000 shows "Reentry Resource Hub" as a centered heading
- [ ] All target directories exist (api, components/ui, lib, lib/db, db/migrations, db/seed)
- [ ] Path alias `@/` resolves to `src/`

### Out of Scope
- Installing any new npm packages
- Database setup or connection code
- shadcn/ui initialization
- Any API routes or components beyond the placeholder page
```

### Plan Prompt (HOW to build it)

Feed this to `/speckit.plan`:

```
## Plan: Project Structure & Configuration

### Technical Context
- Existing Next.js app in `app/` with default scaffold (`src/app/page.js`, `src/app/layout.js`, `src/app/globals.css`).
- Project uses pure JavaScript (no TypeScript), Tailwind CSS v4, ES modules.
- `CLAUDE.md` at repo root defines all conventions.

### Implementation Constraints
- **Stack:** Next.js App Router, Tailwind v4, pure JS
- **Conventions:** ES modules only, no TypeScript files, Tailwind v4 CSS variable syntax
- **Reference:** `CLAUDE.md` "Project Structure" section for target directory layout

### Files to create or modify
- `app/jsconfig.json` (ensure `@/*` → `./src/*` alias)
- `app/src/app/layout.js` (set title to "Reentry Resource Hub", verify Tailwind import)
- `app/src/app/page.js` (centered h1 placeholder)
- New directories with `.gitkeep`: `app/src/app/api/`, `app/src/components/ui/`, `app/src/lib/`, `app/src/lib/db/`, `app/db/migrations/`, `app/db/seed/`

### Files NOT to modify
- `CLAUDE.md`, `docs/*`, `workspace.md`
- `package.json` (no new dependencies)

### Technical Requirements
1. Verify `jsconfig.json` has `compilerOptions.paths` mapping `@/*` to `["./src/*"]`
2. Create each empty directory with a `.gitkeep` file so Git tracks them
3. Update `layout.js` metadata export to set `title: "Reentry Resource Hub"`
4. Replace `page.js` content with a simple centered h1 using Tailwind utility classes

### Verification
- `npm run dev` starts on port 3000 without errors
- Browser shows "Reentry Resource Hub" heading
- `ls app/src/app/api app/src/components/ui app/src/lib/db app/db/migrations app/db/seed` all succeed
- Import using `@/` alias resolves correctly
```

---

## Spec 2: Install & Configure shadcn/ui (JS Mode)

### Specify Prompt (WHAT to build)

Feed this to `/speckit.specify`:

```
## Feature: shadcn/ui Component Library Setup

### User Story
As a developer, I want shadcn/ui configured in pure JavaScript mode so that I can use pre-built, accessible UI components (buttons, cards, inputs) throughout the app without writing them from scratch.

### Description
Set up the shadcn/ui component library in JS mode (no TypeScript). This includes initializing the library, generating a class-name utility function, and pre-generating the first three components needed for upcoming features. All generated files must be `.jsx`, not `.tsx`. Define and create a `preview.jsx` page that displays in an ordered fashion all components and component variants for quick review and iteration throughout the project.

### Acceptance Criteria
- [ ] `components.json` exists with `"tsx": false`
- [ ] A `cn()` class-name utility is available at `@/lib/utils`
- [ ] Button, Card, and Input components render without errors
- [ ] `npm run dev` runs without errors
- [ ] No `.tsx` files exist anywhere in the project

### Out of Scope
- Building any app-specific components or pages
- Database setup
- API routes
- Modifying any files outside the component library and CSS
```

### Plan Prompt (HOW to build it)

Feed this to `/speckit.plan`:

```
## Plan: shadcn/ui Component Library Setup

### Technical Context
- Project uses Next.js App Router, Tailwind CSS v4, pure JavaScript (no TypeScript).
- Path alias `@/*` → `./src/*` is already configured (from Spec 1).
- shadcn/ui supports JS mode via `"tsx": false` in `components.json`.

### Implementation Constraints
- **Stack:** shadcn/ui (new-york style), Tailwind v4 CSS variables, clsx + tailwind-merge
- **Conventions:** All component files must be `.jsx` not `.tsx`. Tailwind v4 CSS variable syntax — no v3 `@apply` patterns.
- **Reference:** `CLAUDE.md` "Code Style" section for Tailwind v4 and shadcn rules

### Files to create or modify
- `app/components.json` (generated by `npx shadcn@latest init`)
- `app/src/lib/utils.js` (`cn()` utility using clsx + tailwind-merge)
- `app/src/components/ui/button.jsx` (generated)
- `app/src/components/ui/card.jsx` (generated)
- `app/src/components/ui/input.jsx` (generated)
- `app/src/app/globals.css` (may be modified by shadcn init)

### Files NOT to modify
- Database files, API routes, `CLAUDE.md`, `docs/*`

### Technical Requirements
1. Run `npx shadcn@latest init` with options: style "new-york", CSS variables yes, Tailwind v4, `tsx: false`, component path `@/components`, utils path `@/lib/utils`
2. Create `src/lib/utils.js` exporting `cn()` (clsx + tailwind-merge)
3. Run `npx shadcn@latest add button card input`
4. Verify all generated files are `.jsx` — rename if `.tsx` was generated
5. If shadcn init modifies `globals.css`, ensure it uses Tailwind v4 CSS variable syntax (not v3 `@apply`)

### Verification
- `components.json` contains `"tsx": false`
- `ls app/src/components/ui/` shows `button.jsx`, `card.jsx`, `input.jsx`
- `cn("foo", "bar")` returns `"foo bar"` (no crash)
- `npm run dev` starts without errors
- `find app -name "*.tsx"` returns no results
```

---

## Spec 3: SQLite Database Connection

### Specify Prompt (WHAT to build)

Feed this to `/speckit.specify`:

```
## Feature: SQLite Database Connection

### User Story
As a developer, I want a reusable database connection module so that all API routes and utilities can access SQLite through a single, properly configured connection.

### Description
Establish the database layer using better-sqlite3. The connection must enforce foreign key constraints on every use. A reusable helper for writing many-to-many junction table relationships should also be provided, since the schema relies heavily on junction tables.

### Acceptance Criteria
- [ ] Calling `getDb()` returns a working better-sqlite3 database instance
- [ ] Foreign keys are enforced (`PRAGMA foreign_keys` returns `1`)
- [ ] A `setManyToMany()` helper is available for junction table writes
- [ ] The database file is gitignored
- [ ] `better-sqlite3` is listed in `package.json` dependencies

### Out of Scope
- Database schema / table creation (next spec)
- Migration runner
- Seed data
- API routes or frontend changes
```

### Plan Prompt (HOW to build it)

Feed this to `/speckit.plan`:

```
## Plan: SQLite Database Connection

### Technical Context
- Database: SQLite via `better-sqlite3` (raw SQL, no ORM) — per `CLAUDE.md`.
- `PRAGMA foreign_keys = ON` must be set per-connection — per `CLAUDE.md` "Database" section.
- Junction table write helper pattern is defined in `docs/schema-design-doc.md` §5 "Reusable many-to-many write helper".
- Database file lives at `app/db/resource-hub.db`.
- Project uses ES modules (`import`/`export`), never CommonJS.

### Implementation Constraints
- **Stack:** `better-sqlite3` synchronous API, ES modules
- **Conventions:** Singleton pattern for DB connection, `PRAGMA foreign_keys = ON` on every connection
- **Reference:** `docs/schema-design-doc.md` §5 for the `setManyToMany` helper signature and implementation

### Files to create or modify
- `app/package.json` (add `better-sqlite3` dependency via `npm install`)
- `app/src/lib/db/index.js` (new — `getDb()` singleton)
- `app/src/lib/db/helpers.js` (new — `setManyToMany()`)
- `app/.gitignore` (add `db/resource-hub.db`)

### Files NOT to modify
- No migration files (next spec handles that)
- No API routes or frontend files

### Technical Requirements
1. Install `better-sqlite3`: `npm install better-sqlite3`
2. Create `src/lib/db/index.js`:
   - Export `getDb()` that returns a cached singleton
   - On first call: open/create `db/resource-hub.db`, run `PRAGMA foreign_keys = ON`, cache instance
   - Use `better-sqlite3` synchronous API (not async)
3. Create `src/lib/db/helpers.js`:
   - Export `setManyToMany(db, table, parentCol, childCol, parentId, childIds)`
   - Implementation: delete existing rows for `parentId`, then insert each `childId`, wrapped in a transaction
4. Add `db/resource-hub.db` to `.gitignore`

### Verification
- `getDb()` returns a database object without throwing
- `getDb().pragma('foreign_keys')` returns `[{ foreign_keys: 1 }]`
- Calling `getDb()` twice returns the same instance (singleton)
- `setManyToMany` is exported and callable
- `db/resource-hub.db` is in `.gitignore`
```

---

## Spec 4: Database Migration Runner & Schema Migration

### Specify Prompt (WHAT to build)

Feed this to `/speckit.specify`:

```
## Feature: Migration Runner & Initial Schema

### User Story
As a developer, I want the database schema created automatically on startup so that all 11 tables are ready without manual SQL execution.

### Description
Build a migration runner that reads plain `.sql` files from a migrations directory, tracks which have been applied, and executes new ones automatically. The first migration creates the complete schema: 2 lookup tables, 5 core tables, and 4 junction tables, plus all indexes. The runner should be idempotent — running it multiple times must not error or duplicate work.

### Acceptance Criteria
- [ ] Starting the dev server creates the database with all 11 tables
- [ ] Running again is idempotent (no errors, no duplicate migrations)
- [ ] A `_migrations` tracking table records which migrations have been applied
- [ ] All foreign key constraints are present on the created tables
- [ ] Tables match the schema design doc exactly (column names, types, defaults)

### Out of Scope
- Seed data (next spec)
- API routes
- Frontend changes
- Rollback/down migrations (not needed for MVP)
```

### Plan Prompt (HOW to build it)

Feed this to `/speckit.plan`:

```
## Plan: Migration Runner & Initial Schema

### Technical Context
- Migrations are plain `.sql` files in `app/db/migrations/`, named with numeric prefixes (e.g., `001_initial_schema.sql`).
- `getDb()` singleton is already available from Spec 3 at `@/lib/db/index.js`.
- Complete DDL (all CREATE TABLE and CREATE INDEX statements) is in `docs/schema-design-doc.md` §4.
- The project has 11 tables total: `categories`, `offense_types`, `resources`, `pending_resources`, `clients`, `referrals`, `validation_logs`, `resource_categories`, `resource_offense_restrictions`, `pending_resource_categories`, `client_needs`.

### Implementation Constraints
- **Stack:** `better-sqlite3` synchronous API, plain `.sql` files, ES modules
- **Conventions:** Migrations tracked in a `_migrations` table, each migration wrapped in a transaction, numeric filename prefix for ordering
- **Reference:** `docs/schema-design-doc.md` §4 "Complete Schema (SQLite DDL)" — copy DDL exactly

### Files to create or modify
- `app/src/lib/db/migrate.js` (new — `runMigrations(db)` function)
- `app/db/migrations/001_initial_schema.sql` (new — all CREATE TABLE + CREATE INDEX statements)
- `app/src/lib/db/index.js` (add `runMigrations(db)` call after connection setup)

### Files NOT to modify
- No API routes, no frontend files, no seed data

### Technical Requirements
1. Create `src/lib/db/migrate.js` exporting `runMigrations(db)`:
   - Create `_migrations` table if not exists: `(id INTEGER PRIMARY KEY, name TEXT UNIQUE, applied_at TEXT DEFAULT (datetime('now')))`
   - Read all `.sql` files from `db/migrations/` directory, sorted alphabetically
   - For each file not already recorded in `_migrations`: execute the SQL in a transaction, then insert filename into `_migrations`
   - Log applied migrations to console (e.g., `"Applied migration: 001_initial_schema.sql"`)
2. Create `db/migrations/001_initial_schema.sql`:
   - Copy all CREATE TABLE statements from `docs/schema-design-doc.md` §4 exactly (lookup tables first, then core tables, then junction tables)
   - Copy all CREATE INDEX statements from §4
   - Do NOT include any INSERT statements
3. Update `src/lib/db/index.js`:
   - After `PRAGMA foreign_keys = ON`, call `runMigrations(db)`

### Verification
- Delete `db/resource-hub.db`, run `npm run dev` — all 11 tables created
- Run `npm run dev` again — no errors, `_migrations` still has one row
- Spot-check: `resources` table has 20 columns, `resource_categories` has composite PK on `(resource_id, category_id)`
- `_migrations` table contains exactly: `001_initial_schema.sql`
```

---

## Spec 5: Seed Data

### Specify Prompt (WHAT to build)

Feed this to `/speckit.specify`:

```
## Feature: Seed Data

### User Story
As a developer, I want lookup tables populated and sample resources in the database so that I can develop and test UI features against realistic data.

### Description
Populate the 22 resource categories and 6 offense types from the project's fixed taxonomy. Add 5-10 sample resources representing real King County, WA reentry services across different categories, with junction table assignments. At least one resource should have a `needs_review` status for testing filter UI later.

### Acceptance Criteria
- [ ] `categories` table has exactly 22 rows
- [ ] `offense_types` table has exactly 6 rows
- [ ] `resources` table has 5-10 sample rows with realistic data
- [ ] `resource_categories` links each sample resource to at least one category
- [ ] At least one resource has `status = 'needs_review'`
- [ ] At least one resource has offense restrictions in `resource_offense_restrictions`
- [ ] Running migrations again does not duplicate any data

### Out of Scope
- Sample clients or referrals (Phase 4)
- Pending resources (Phase 3)
- API routes or frontend changes
```

### Plan Prompt (HOW to build it)

Feed this to `/speckit.plan`:

```
## Plan: Seed Data

### Technical Context
- Categories (22 entries) and offense_types (6 entries) are defined in `docs/schema-design-doc.md` §2, §3, and the seed SQL in §4.
- Schema tables already exist from Spec 4's migration.
- Migration runner from Spec 4 will pick up new `.sql` files automatically.

### Implementation Constraints
- **Stack:** Plain SQL, `INSERT OR IGNORE` for idempotency
- **Conventions:** Seed data delivered as a migration file (tracked by runner), not a separate script
- **Reference:** `docs/schema-design-doc.md` "Seed Data" section for exact category names/descriptions and offense type values

### Files to create or modify
- `app/db/migrations/002_seed_data.sql` (new)

### Files NOT to modify
- `001_initial_schema.sql`, database connection code, frontend files, API routes

### Technical Requirements
1. Create `db/migrations/002_seed_data.sql`:
   - `INSERT OR IGNORE` all 22 categories with names and descriptions matching `docs/schema-design-doc.md` exactly
   - `INSERT OR IGNORE` all 6 offense_types matching the doc exactly
   - `INSERT OR IGNORE` 5-10 sample resources for King County, WA. Include realistic orgs:
     - Housing (e.g., DESC, Catholic Community Services)
     - Legal (e.g., Northwest Justice Project)
     - Employment (e.g., Pioneer Human Services)
     - Food (e.g., Northwest Harvest)
     - At least one with `status = 'needs_review'`
     - At least one with `source = 'ai_discovered'` and a `confidence_score`
   - `INSERT OR IGNORE` into `resource_categories` linking each resource to 1-3 categories
   - `INSERT OR IGNORE` into `resource_offense_restrictions` for at least one resource (e.g., a housing resource excluding `sex_offense`)
2. Use `INSERT OR IGNORE` throughout so re-running is safe

### Verification
- `SELECT COUNT(*) FROM categories` returns 22
- `SELECT COUNT(*) FROM offense_types` returns 6
- `SELECT COUNT(*) FROM resources` returns 5-10
- `SELECT COUNT(*) FROM resource_categories` returns > 0
- `SELECT * FROM resources WHERE status = 'needs_review'` returns at least 1 row
- `SELECT * FROM resource_offense_restrictions` returns at least 1 row
- `_migrations` table now has two rows: `001_initial_schema.sql` and `002_seed_data.sql`
```

---

## Feeding Order & Notes

### Sequence

| #   | Spec                              | Depends On | Deliverable                                        |
| --- | --------------------------------- | ---------- | -------------------------------------------------- |
| 1   | Project Structure & Configuration | —          | Directories, aliases, placeholder page             |
| 2   | shadcn/ui Setup (JS Mode)         | Spec 1     | Component library, cn() utility, Button/Card/Input |
| 3   | SQLite Database Connection        | Spec 1     | `getDb()` singleton, `setManyToMany` helper        |
| 4   | Migration Runner & Schema         | Spec 3     | Migration runner, all 11 tables created            |
| 5   | Seed Data                         | Spec 4     | 22 categories, 6 offense types, sample resources   |

### Workflow per Spec

For each spec above, follow the Spec Kit phases in order:

1. **`/speckit.specify`** — paste the Specify prompt, review the output
2. **`/speckit.plan`** — paste the Plan prompt, review the output
3. **`/speckit.tasks`** — let Spec Kit break the plan into tasks, review
4. **`/speckit.implement`** — let the agent execute tasks
5. **Verify** — run acceptance checks manually
6. **Commit** — one commit per spec

### Tips

- **One spec at a time.** Don't combine specs — each should be a single Spec Kit session.
- **Verify before advancing.** After each spec, confirm acceptance criteria before starting the next.
- **Keep the constitution light.** Your `CLAUDE.md` already serves as the project constitution. Point Spec Kit to it rather than duplicating rules.
- **Use `/speckit.clarify` if the agent drifts.** If the implementation starts touching files outside the spec's scope, stop and re-clarify.
- **Commit after each spec.** One commit per spec keeps the history clean and makes rollback easy.

### What Comes After Phase 1

Once Foundation is complete, Phase 2 (Core CRUD) would be broken into similar atomic specs:

- Resources GET API (list with pagination + category join)
- Resources POST API (create with Zod validation + junction table writes)
- Resources PUT API (update)
- Resources DELETE API (soft-delete → archive)
- Resource Catalog UI (grid/list view)
- Add/Edit Resource Form UI
- Categories API (read-only endpoint)
