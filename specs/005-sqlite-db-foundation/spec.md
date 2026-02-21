# Feature Specification: SQLite Database Foundation

**Feature Branch**: `005-sqlite-db-foundation`
**Created**: 2026-02-21
**Status**: Draft
**Input**: User description: "Database Foundation for Reentry Resource Hub MVP. Set up SQLite via better-sqlite3 with a migration runner, migration SQL files, and seed data."

## Clarifications

### Session 2026-02-21

- Q: Should migrations run automatically on app startup, via a standalone CLI command, or both? → A: Both — auto-run on startup and available as a standalone CLI command.
- Q: Should each migration file execute within its own transaction for atomicity? → A: Yes — each migration file runs in its own transaction (all-or-nothing per file).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Database Initialization on First Run (Priority: P1)

When the application starts for the first time, the database is automatically created with the complete schema so that all downstream features (resource CRUD, client management, referrals) have a functioning data layer from day one.

**Why this priority**: Without a working database and schema, no other feature in the application can function. This is the foundational dependency for the entire MVP.

**Independent Test**: Can be fully tested by running the application startup sequence and verifying all 11 tables exist with correct columns, constraints, and foreign key relationships.

**Acceptance Scenarios**:

1. **Given** the application has never been run before, **When** the dev server starts, **Then** the SQLite database file is created and all 11 tables (5 core, 2 lookup, 4 junction) are present with correct column definitions.
2. **Given** the database already exists with all tables, **When** the dev server starts again, **Then** no errors occur and existing data is preserved (migrations are tracked and not re-applied).
3. **Given** the database connection is established, **When** any query runs, **Then** foreign key constraints are enforced (PRAGMA foreign_keys = ON is active).

---

### User Story 2 - Seed Data Population (Priority: P1)

The categories lookup table is populated with the fixed set of 22 resource categories and the offense_types table with the 6 offense restriction types, so that the application has the reference data needed for resource categorization, filtering, and client-resource matching.

**Why this priority**: Categories and offense types are referenced by junction tables throughout the schema. Without seed data, no resources can be categorized and no client matching can occur.

**Independent Test**: Can be tested by querying the categories table and verifying all 22 entries are present with correct names and descriptions, and the offense_types table has all 6 entries.

**Acceptance Scenarios**:

1. **Given** migrations have run, **When** the categories table is queried, **Then** exactly 22 categories are returned matching the defined set (Housing, Shelters, Basic Needs & Supplies, Food, IDs & Documents, Healthcare, Mental Health, Substance Use & Recovery, Education & Financial Aid, Employment Readiness, Jobs, Legal, Transportation, Benefits & Entitlements, Childcare & Family, Financial Services, Technology Access, Faith & Community, Domestic Violence, Veterans Services, Sex Offense Services, Reentry Programs).
2. **Given** migrations have run, **When** the offense_types table is queried, **Then** exactly 6 offense types are returned (sex_offense, violent_offense, arson, drug_offense, dv_offense, felony).
3. **Given** seed data already exists, **When** the seed script runs again, **Then** no duplicate entries are created and no errors occur.

---

### User Story 3 - Migration Runner Executes SQL Files in Order (Priority: P1)

Plain SQL migration files placed in the migrations directory are executed in sequential order, enabling the schema to evolve incrementally as new features are added. The runner tracks which migrations have already been applied.

**Why this priority**: An ordered migration system is essential for reliable schema evolution. Without it, developers cannot safely add or modify tables as the project grows.

**Independent Test**: Can be tested by placing multiple numbered SQL files in the migrations directory, running the migration runner (either via app startup or standalone CLI command), and verifying each was applied in order and recorded as completed.

**Acceptance Scenarios**:

1. **Given** migration files exist named with sequential prefixes (e.g., 001_initial_schema.sql, 002_seed_data.sql), **When** the migration runner executes, **Then** files are applied in ascending order by their prefix number.
2. **Given** some migrations have already been applied, **When** a new migration file is added and the runner executes, **Then** only the new migration is applied; previously applied migrations are skipped.
3. **Given** a migration file contains invalid SQL, **When** the runner attempts to apply it, **Then** the entire migration file is rolled back (no partial changes), the runner reports the error with file name and detail, and does not apply subsequent migrations.

---

### User Story 4 - Database Connection Module (Priority: P2)

A shared database connection module provides a consistent, correctly configured database handle to all parts of the application, ensuring foreign keys are always enforced and the connection is reusable.

**Why this priority**: A centralized connection module prevents configuration drift (e.g., forgetting PRAGMA foreign_keys) and simplifies database access across all API route handlers.

**Independent Test**: Can be tested by importing the connection module in a script and verifying PRAGMA foreign_keys returns 1, and that the same connection instance is returned on repeated imports.

**Acceptance Scenarios**:

1. **Given** any module imports the database connection, **When** it queries `PRAGMA foreign_keys`, **Then** the result is 1 (ON).
2. **Given** multiple modules import the database connection, **When** they each reference the connection, **Then** they receive the same singleton instance (not multiple open connections).

---

### Edge Cases

- What happens when the database file path directory does not exist? The connection module should create it automatically.
- What happens when a migration file is empty? The runner should skip it without error.
- What happens when migration files are added out of order (e.g., 003 exists but 002 is missing)? The runner should apply only files that have not yet been recorded, in numeric order.
- What happens if the database is corrupted or locked by another process? The connection module should report a clear error message on startup.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST create a SQLite database file on first application startup if one does not already exist.
- **FR-002**: System MUST execute plain SQL migration files from a designated migrations directory in sequential numeric order, both automatically on application startup and via a standalone CLI command.
- **FR-003**: System MUST track which migrations have been applied and skip previously applied migrations on subsequent runs.
- **FR-004**: System MUST wrap each migration file in its own transaction — if any statement fails, the entire migration is rolled back, the error is reported with file name and detail, and subsequent migrations are not applied.
- **FR-005**: System MUST set `PRAGMA foreign_keys = ON` on every database connection before any queries execute.
- **FR-006**: System MUST provide a singleton database connection module that returns the same configured connection instance to all consumers.
- **FR-007**: System MUST create all 11 tables defined in the schema: resources, pending_resources, clients, referrals, validation_logs, categories, offense_types, resource_categories, resource_offense_restrictions, pending_resource_categories, client_needs.
- **FR-008**: System MUST enforce referential integrity via foreign key constraints on all junction and relationship tables.
- **FR-009**: System MUST populate the categories lookup table with exactly 22 predefined entries during initial setup.
- **FR-010**: System MUST populate the offense_types lookup table with exactly 6 predefined entries during initial setup.
- **FR-011**: System MUST create database indexes on frequently queried columns (resource status, city, source; pending resource timestamps; referral foreign keys; validation log foreign keys and dates).
- **FR-012**: Seed data population MUST be idempotent — running it multiple times produces no duplicates or errors.
- **FR-013**: System MUST provide a reusable helper function for managing many-to-many relationships (delete-and-reinsert pattern within a transaction).

### Key Entities

- **Resource**: A verified community resource or service (organization name, contact info, location, eligibility, status, categories, offense restrictions).
- **Pending Resource**: An AI-discovered resource candidate awaiting human review (similar to Resource but in a separate staging area with confidence scoring and raw metadata).
- **Client**: A justice-impacted individual receiving peer support (name, demographics, contact info, housing status, offense type, needs).
- **Referral**: A logged connection between a client and a resource (date, status tracking from referred through outcome).
- **Validation Log**: An audit record of URL health checks on resources (status codes, validity, suggested fixes).
- **Category**: One of 22 fixed resource taxonomy entries used for classification and client-resource matching.
- **Offense Type**: One of 6 offense restriction types used for eligibility filtering.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 11 database tables are created correctly on first application startup, verified by querying table metadata.
- **SC-002**: All 22 categories and 6 offense types are present in their respective lookup tables after initial setup.
- **SC-003**: Foreign key constraints actively prevent orphaned records — inserting a referral with a nonexistent client_id is rejected.
- **SC-004**: Migration runner correctly applies new migration files without re-running previously applied ones, enabling incremental schema evolution.
- **SC-005**: Database setup completes in under 2 seconds on a standard development machine.
- **SC-006**: The database layer supports all query patterns defined in the schema design document (resource reads with category aggregation, category filtering, client-resource matching by needs overlap).

## Assumptions

- The database file will be stored in a local project directory (e.g., `db/` or project root), not in a system-wide location.
- Migration files follow a numeric prefix naming convention (e.g., `001_`, `002_`) to establish execution order.
- The application is single-user; no concurrent write contention is expected.
- Sample resource seed data is optional and separate from the required lookup table seeds.
- The `better-sqlite3` npm package is the sole database driver; no additional ORMs or query builders are used.
