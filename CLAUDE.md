# Reentry Resource Hub

A web app helping a peer support specialist discover, manage, and share reentry resources for justice-impacted individuals in King County, WA. Single-user MVP — no auth required.

## User Notes/Directives

- **Bash Instance:** Your Claude Code instance is running in a Git Bash terminal -- use the appropriate Bash commands (Read, Write, etc.) to read and navigate the repo.

- **Error Black Hole:** If you encounter an error, pause and think carefully about the cause of the error, and attempt a single fix. If you continue to get errors, escalate to the user immediately with careful notes about the error. **Do not** keep digging that hole.

## Tech Stack

- **Frontend + API:** Next.js (App Router) with pure JavaScript (no TypeScript), Tailwind CSS v4 (CSS variable syntax), shadcn/ui (`"tsx": false` in `components.json` for JS mode)
- **API Layer:** Next.js Route Handlers (`app/api/`) — no separate Express server
- **Database:** SQLite via `better-sqlite3` — no ORM, use raw SQL
- **Validation:** Zod for all API input validation
- **Data Fetching:** Server Components for page loads, SWR for interactive features (search, filters, inbox actions)
- **Automation:** n8n (Docker self-hosted) + Ollama (local LLM, primary) + OpenRouter (API fallback) — see `docs/n8n-design-doc.md`
- **Deployment:** Vercel (single app — frontend + API)
- **Language:** JavaScript ES6+ modules throughout

## Project Structure

```
docs/              → Design documents (PDD, hub writeup, n8n design, schema design)
app/               → Next.js App Router
  api/             → Route Handlers (REST API endpoints)
  (routes)/        → Page components
components/        → React components
  ui/              → shadcn/ui generated components (.jsx)
lib/               → Shared utilities
  db/              → SQLite connection, helpers, migration runner
db/
  migrations/      → Plain .sql migration files
  seed/            → Seed data SQL files
n8n/               → n8n workflow exports, docker-compose, env config
  workflows/       → Exported JSON workflow files
```

## Commands

```bash
npm install && npm run dev    # Dev server (port 3000, includes API routes)
npm run db:migrate            # Run pending SQL migrations (auto-runs on app startup too)
npm run db:seed               # Load sample resources for dev/testing
```

## Code Style

- ES modules (`import`/`export`), never CommonJS (`require`)
- Pure JavaScript — do not use TypeScript
- Tailwind v4 syntax with CSS variables — no Tailwind v3 `@apply` patterns
- shadcn/ui components for all form elements, modals, and UI primitives (JS mode: `"tsx": false`)
- Zod schemas co-located with route handlers for input validation
- Lean function design — keep functions under 70 lines (when prototyping, mark large functions for refactor to comply)

## Database

- SQLite via `better-sqlite3` with raw SQL queries (no ORM, no query builder)
- `PRAGMA foreign_keys = ON` must be set per-connection
- Migration scripts as plain `.sql` files in `db/migrations/`
- Soft-delete resources by setting `status = 'archived'` — never hard delete without user confirm
- Multi-value fields (categories, offense restrictions, client needs) use **junction tables**, not JSON arrays — see `docs/schema-design-doc.md`
- Core tables: `resources`, `pending_resources`, `clients`, `referrals`, `validation_logs`
- Lookup tables: `categories` (22 fixed entries), `offense_types`
- Junction tables: `resource_categories`, `resource_offense_restrictions`, `pending_resource_categories`, `client_needs`
- Pagination: offset-based (`?page=1&limit=20`)

## API Design

Next.js Route Handlers under `app/api/`:

- `/api/resources` — CRUD for verified resources
- `/api/pending-resources` — inbox for AI-discovered resources (approve/reject workflow)
- `/api/clients` — client profile management
- `/api/referrals` — log and track client-to-resource referrals
- `/api/validation-logs` — link check results (written by n8n, read-only from frontend)
- `/api/categories` — read-only list of resource categories (from lookup table)

n8n workflows POST to `/api/pending-resources` (discovery) and update resource status (validation).

## Key Features (MVP)

1. **Resource Database** — CRUD catalog with grid/list view, offset pagination, search, and category/location filters
2. **AI Discovery (n8n)** — automated weekly scraping → pending inbox → approve/reject workflow, plus manual "Deep Search" trigger
3. **Link Validation (n8n)** — weekly URL checks, status badges (green/yellow/red), flags broken links as `needs_review`
4. **Search & Filtering** — real-time text search (SWR), multi-select category filter, location dropdown, status filter
5. **Client Management** — client profiles, referral logging via "Refer" button on resource cards, referral history view
6. **Client Matching** — simple tag overlap: match client `needs` against resource `categories`, ranked by overlap count

## Development Phases

1. **Foundation** — Next.js scaffold with shadcn/ui, SQLite schema, migrations, seed data
2. **Core CRUD** — Resources API + UI, search/filter, pagination
3. **Automation** — n8n discovery/validation workflows, pending inbox UI
4. **Client Module** — Clients CRUD, referral logging, client-resource matching, UI polish

## Gotchas

- **Dev server port:** Next.js auto-increments if port 3000 is occupied (e.g., 3003). Always check actual port from dev server output before using playwright-cli or curl — wrong port causes silent timeouts.
- The PDD (`docs/pdd.md`) is the source of truth — it overrides `docs/hub-writeup.md` on all technical decisions
- Resource categories are a fixed set of 22 — defined in `categories` lookup table and seeded in migration. Full list in `docs/schema-design-doc.md`
- n8n is the automation layer — do not build Python microservices or call AI APIs directly from the app
- Ollama is the primary LLM provider (local); OpenRouter is the API fallback (<$0.25/M tokens). See `docs/n8n-design-doc.md` for model routing details
- shadcn/ui works in pure JS — set `"tsx": false` in `components.json` and use `jsconfig.json` for path aliases
- No separate Express server — all API routes live in Next.js Route Handlers for single-deployment on Vercel

## Known Issues & Deferred Fixes

Track items discovered during development that can't be fixed in the current task/phase. **Check this list when starting new work** — if a fix belongs in your current scope, handle it.

*(No open issues — check back after next feature)*

## Troubleshooting & Workarounds

Record errors, fixes, and workarounds encountered during development. This section persists across context resets so solutions aren't re-discovered from scratch.

- **`SyntaxError: Invalid or unexpected token` in inline `node -e` scripts** → Bash escapes `!` inside double-quoted strings (e.g., `!!` becomes history expansion, `!==` breaks). → Write a temp `.js` file and run it with `node file.js` instead of `node -e "..."` for any script containing `!`, `!!`, or `!==`.

## Active Technologies

- JavaScript ES6+ (no TypeScript), Node.js + Next.js 16.1.6, React 19.2.3, Tailwind CSS v4, shadcn/ui (new-york style), clsx, tailwind-merge, class-variance-authority, lucide-react, tw-animate-css, radix-ui (001-shadcn-ui-setup)
- SQLite via `better-sqlite3` ^12.6.2, custom migration runner (`app/src/lib/db/migrate.js`) (005-sqlite-db-foundation)

## Recent Changes

- 001-shadcn-ui-setup: **Complete.** shadcn/ui initialized (new-york style, `"tsx": false`), Button/Card/Input components generated as `.jsx`. Font/palette preview page at `/preview/fonts` compares Inter, Manrope, IBM Plex Sans, Sora across dark-teal and warm-parchment themes. Font and palette choices pending — once decided, map values into `globals.css` OKLCH variables. shadcn components are installed but not yet rendered in any app page; next UI feature will be their first real consumer. Radix uses unified `radix-ui` package (not individual `@radix-ui/react-*`).
- 005-sqlite-db-foundation: **Complete.** SQLite foundation: `better-sqlite3`, db connection singleton (`app/src/lib/db/index.js`), migration runner (`app/src/lib/db/migrate.js`), `setManyToMany` helper (`app/src/lib/db/helpers.js`), schema DDL (`db/migrations/001_schema.sql` — 11 tables + 9 indexes), seed data (`db/migrations/002_seed_data.sql` — 22 categories + 6 offense types), CLI scripts (`npm run db:migrate`, `npm run db:seed`), sample resources (`db/seed/sample-resources.sql`). `"type": "module"` added to `app/package.json`.
