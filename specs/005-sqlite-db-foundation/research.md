# Research: SQLite Database Foundation

**Date**: 2026-02-21
**Feature**: 005-sqlite-db-foundation

## R1: better-sqlite3 ES Module Compatibility

**Decision**: Use `better-sqlite3` as a direct dependency in `app/package.json` with ES module `import` syntax.

**Rationale**: `better-sqlite3` supports ESM via `import Database from 'better-sqlite3'`. It is synchronous (no async/await needed), which simplifies the migration runner and singleton pattern. The synchronous API means module-level initialization is straightforward — no top-level `await` required.

**Alternatives considered**:
- `sql.js` (WASM-based SQLite): Async API, larger bundle, no native performance. Rejected — unnecessary complexity for server-side Node.js.
- `knex` (query builder): Violates Constitution Principle II (no query builder). Rejected.

## R2: Migration Runner Design Pattern

**Decision**: Custom lightweight migration runner (~40 lines) using a `_migrations` tracking table.

**Rationale**: The migration runner is simple enough that a library adds unnecessary dependency weight. The pattern: (1) ensure `_migrations` table exists, (2) read `.sql` files sorted by name, (3) skip already-applied, (4) execute each pending file in a transaction. `better-sqlite3` provides `db.exec()` for multi-statement SQL and `db.transaction()` for atomic wrapping.

**Alternatives considered**:
- `umzug` (migration framework): Supports custom storage, but is async-first and designed for Sequelize/ORMs. Overkill for plain SQL files.
- `node-pg-migrate` / `db-migrate`: PostgreSQL-focused, wrong database.
- Embed DDL in JavaScript: Loses the benefit of plain `.sql` files (harder to review, no syntax highlighting). Rejected per project conventions.

## R3: Database File Path Resolution

**Decision**: Resolve `db/resource-hub.db` relative to repository root using `path.resolve()` from `import.meta.url`.

**Rationale**: `import.meta.url` provides the current module's file URL. Using `fileURLToPath` + `path.resolve` navigates from `app/src/lib/db/` up to repo root, then into `db/resource-hub.db`. This works regardless of the current working directory when Node.js is invoked.

**Alternatives considered**:
- Environment variable (`DATABASE_URL`): Good for production but adds configuration burden for MVP. Can be added later.
- `process.cwd()` relative: Brittle — depends on where `npm run dev` is invoked from (could be `app/` or repo root).

## R4: Seed Data Idempotency Strategy

**Decision**: Use `INSERT OR IGNORE` for category and offense type seed data in migration 002.

**Rationale**: `INSERT OR IGNORE` silently skips rows where the `UNIQUE` constraint on `name` would be violated. This makes the seed migration safe to replay (though the migration runner tracks it so it only runs once). The 22 categories and 6 offense types all have `UNIQUE` on `name`, so `INSERT OR IGNORE` is sufficient.

**Alternatives considered**:
- `INSERT ... ON CONFLICT DO NOTHING`: Equivalent in SQLite, but `OR IGNORE` is shorter and more idiomatic for SQLite.
- Separate seed script only (not in migration): Doesn't auto-run on startup, violating FR-009/FR-010 requirement for automatic population.

## R5: Vercel Deployment Consideration

**Decision**: SQLite database file is ephemeral on Vercel (serverless). Acceptable for MVP.

**Rationale**: Vercel serverless functions have a writable `/tmp` directory but it's ephemeral — data doesn't persist across cold starts. For local development, `db/resource-hub.db` persists. For production deployment, the database would need to move to a persistent service (e.g., Turso, LiteFS, or a VPS). This is a known limitation documented in the PDD and acceptable for the MVP stage.

**Alternatives considered**:
- Turso (hosted SQLite): Good future option but adds complexity for MVP.
- Switch to PostgreSQL: Violates Constitution Principle II and project constraints.
