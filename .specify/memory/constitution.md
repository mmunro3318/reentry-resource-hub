<!--
  Sync Impact Report
  ==================
  Version change: 0.0.0 → 1.0.0 (initial ratification)
  Added principles:
    - I. Pure JavaScript
    - II. SQLite Direct
    - III. Single Deployment
    - IV. n8n Automation
    - V. Lean Code
    - VI. Safe Data
  Added sections:
    - Tech Stack Constraints
    - Development Workflow
    - Governance
  Templates requiring updates:
    - .specify/templates/plan-template.md ✅ no changes needed (Constitution Check is generic)
    - .specify/templates/spec-template.md ✅ no changes needed (structure-agnostic)
    - .specify/templates/tasks-template.md ✅ no changes needed (path conventions flexible)
  Follow-up TODOs: none
-->

# Reentry Resource Hub Constitution

## Core Principles

### I. Pure JavaScript

All application code MUST use JavaScript ES6+ modules (`import`/`export`).
TypeScript is prohibited. CommonJS (`require`) is prohibited.
shadcn/ui components MUST use JS mode (`"tsx": false` in `components.json`).

### II. SQLite Direct

The database layer MUST use `better-sqlite3` with raw SQL queries.
No ORM, no query builder. `PRAGMA foreign_keys = ON` MUST be set
per-connection. Migrations are plain `.sql` files in `db/migrations/`.

### III. Single Deployment

All API routes MUST live in Next.js Route Handlers (`app/api/`).
No separate Express server or backend process. The app deploys as a
single unit to Vercel. Zod schemas MUST be co-located with their
route handlers.

### IV. n8n Automation

All AI processing and automated workflows MUST run through n8n
(Docker self-hosted). The app MUST NOT call AI APIs (Ollama, OpenRouter)
directly. n8n communicates with the app via REST endpoints
(`/api/pending-resources`, resource status updates).

### V. Lean Code

Functions MUST stay under 70 lines. Larger functions during prototyping
MUST be marked for refactor. Prefer simplicity over abstraction — no
premature helpers or utilities for one-time operations.

### VI. Safe Data

Resources MUST be soft-deleted (`status = 'archived'`), never hard-deleted
without explicit user confirmation. Multi-value fields MUST use junction
tables, not JSON arrays. The 22 resource categories are a fixed set
defined in the `categories` lookup table.

## Tech Stack Constraints

Locked dependencies for the MVP:

| Layer | Technology | Notes |
|-------|-----------|-------|
| Frontend | Next.js App Router, Tailwind CSS v4, shadcn/ui | CSS variable syntax, no v3 `@apply` |
| Data fetching | Server Components + SWR | SWR for interactive features only |
| Database | SQLite via better-sqlite3 | Raw SQL, no ORM |
| Validation | Zod | Co-located with route handlers |
| Automation | n8n + Ollama (primary) + OpenRouter (fallback) | See `docs/n8n-design-doc.md` |
| Deployment | Vercel | Single app: frontend + API |

## Development Workflow

- The PDD (`docs/pdd.md`) is the **source of truth** and overrides
  `docs/hub-writeup.md` on all technical decisions.
- Development follows four phases: Foundation → Core CRUD → Automation →
  Client Module.
- Pagination is offset-based (`?page=1&limit=20`).
- Schema design follows `docs/schema-design-doc.md`.

## Governance

This constitution supersedes conflicting guidance in any other project
document except `CLAUDE.md` (which it mirrors). Amendments require:

1. A documented rationale for the change.
2. Version bump following semver (MAJOR for principle removal/redefinition,
   MINOR for additions, PATCH for clarifications).
3. Update to all dependent spec-kit templates if principle-driven sections
   change.

Compliance: every feature spec and implementation plan MUST pass a
Constitution Check gate before implementation begins.

**Version**: 1.0.0 | **Ratified**: 2026-02-17 | **Last Amended**: 2026-02-17
