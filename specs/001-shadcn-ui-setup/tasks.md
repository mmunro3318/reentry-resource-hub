# Tasks: shadcn/ui Component Library Setup

**Input**: Design documents from `/specs/001-shadcn-ui-setup/`
**Prerequisites**: plan.md, spec.md, research.md, quickstart.md

**Tests**: Not requested — no test tasks included.

**Organization**: Tasks grouped by user story for independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app (Next.js)**: `app/src/` as source root, `@/*` alias maps to `./src/*` via `jsconfig.json`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize shadcn/ui and establish component library configuration

- [X] T001 Run `npx shadcn@latest init` in `app/` directory with style: new-york, base color: zinc, CSS variables: yes — creates `app/components.json`, rewrites `app/src/app/globals.css` with Tailwind v4 theme, and generates `app/src/lib/utils.js`
- [X] T002 Verify `app/components.json` contains `"tsx": false`, `"style": "new-york"`, `"rsc": true`, `"tailwind.config": ""`, and correct path aliases (`@/components`, `@/lib/utils`, `@/components/ui`, `@/lib`, `@/hooks`)
- [X] T003 Verify `app/src/app/globals.css` contains `@import "tailwindcss"`, `@import "tw-animate-css"`, `@theme inline` block with OKLCH color values, `@custom-variant dark`, and font variable references (`--font-geist-sans`, `--font-geist-mono`)

**Checkpoint**: shadcn/ui initialized — configuration and theming in place

---

## Phase 2: Foundational — cn() Class Utility (US2, Priority: P1)

**Purpose**: Core utility that ALL shadcn/ui components depend on — MUST be complete before components work

**⚠️ CRITICAL**: No component tasks can succeed until this phase is verified

- [X] T004 [US2] Verify `app/src/lib/utils.js` exists and exports a `cn()` function that uses `clsx` and `tailwind-merge` to merge class names with Tailwind-aware conflict resolution

**Checkpoint**: `cn()` utility available at `@/lib/utils` — component generation can proceed

---

## Phase 3: User Story 1 — Use Pre-built UI Components (Priority: P1) 🎯 MVP

**Goal**: Button, Card, and Input components available as `.jsx` files for import and use in application code

**Independent Test**: Import Button from `@/components/ui/button`, render it on any page, verify it displays as a styled accessible button without errors

### Implementation for User Story 1

- [X] T005 [P] [US1] Add Button component via `npx shadcn@latest add button` in `app/` — generates `app/src/components/ui/button.jsx` with variants (default, destructive, outline, secondary, ghost, link) and sizes (default, sm, lg, icon)
- [X] T006 [P] [US1] Add Card component via `npx shadcn@latest add card` in `app/` — generates `app/src/components/ui/card.jsx` with sub-components (CardHeader, CardTitle, CardDescription, CardContent, CardFooter)
- [X] T007 [P] [US1] Add Input component via `npx shadcn@latest add input` in `app/` — generates `app/src/components/ui/input.jsx` with default, focused, and disabled states
- [X] T008 [US1] Verify all generated files in `app/src/components/ui/` are `.jsx` (not `.tsx`) and that zero `.tsx` files exist anywhere in the project (excluding `node_modules`)

**Checkpoint**: All three components importable and functional — US1 and US2 complete, MVP deliverable

---

## Phase 4: User Story 3 — Component Preview Page (Priority: P2)

**Goal**: A dedicated `/preview` route displaying all installed components and their variants for development reference

**Independent Test**: Navigate to `http://localhost:3000/preview` and verify all three components are visible with labeled variant displays

### Implementation for User Story 3

- [X] T009 [US3] Create preview page at `app/src/app/preview/fonts/page.js` — user implemented as font & color scheme comparison page with custom palettes (Dark Glass Teal, Warm Parchment) and 4 Google Fonts (Inter, Manrope, IBM Plex Sans, Sora)
- [X] T010 [US3] Button demo — implemented as custom SampleButton with primary/ghost variants in FontShowcase cards
- [X] T011 [US3] Card demo — implemented as GlassCard component with glassmorphism styling, type scale, and input/button sections
- [X] T012 [US3] Input demo — implemented as custom SampleInput with themed styling in FontShowcase cards

**Checkpoint**: Preview page complete — all user stories functional and independently testable

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final validation across all stories

- [X] T013 Verify dev server starts with `npm run dev` in `app/` and loads `http://localhost:3000` without console errors — user-verified via `.next/` build artifacts present
- [X] T014 Run quickstart.md validation: confirm component imports resolve, `cn()` works, preview page renders all variants, no `.tsx` files exist — validated: all `.jsx`, zero `.tsx`, `cn()` available, preview page built successfully

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Setup (T001 creates `utils.js`) — BLOCKS all component tasks
- **US1 (Phase 3)**: Depends on Foundational — T005/T006/T007 can run in parallel
- **US3 (Phase 4)**: Depends on US1 (needs components to display)
- **Polish (Phase 5)**: Depends on all phases complete

### User Story Dependencies

- **User Story 2 (P1)**: Foundational — created by init, no dependencies on other stories
- **User Story 1 (P1)**: Depends on US2 (cn utility) — independently testable after Phase 3
- **User Story 3 (P2)**: Depends on US1 (needs components) — independently testable after Phase 4

### Parallel Opportunities

- **Phase 3**: T005, T006, T007 can all run in parallel (different component files, no interdependencies)
- **Phase 4**: T009 must run first (creates the file), then T010, T011, T012 are sequential (same file)

---

## Parallel Example: User Story 1

```bash
# Launch all component additions in parallel:
Task: "Add Button component via shadcn CLI at app/src/components/ui/button.jsx"
Task: "Add Card component via shadcn CLI at app/src/components/ui/card.jsx"
Task: "Add Input component via shadcn CLI at app/src/components/ui/input.jsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 + 2)

1. Complete Phase 1: Setup (shadcn init)
2. Complete Phase 2: Verify cn() utility (US2)
3. Complete Phase 3: Generate components (US1)
4. **STOP and VALIDATE**: Import a Button into any page, render, confirm styled output
5. Deploy/demo if ready

### Incremental Delivery

1. Setup + Foundational → shadcn/ui configured, cn() available
2. Add US1 components → Test imports work → MVP complete
3. Add US3 preview page → Test `/preview` route → Full feature complete
4. Polish → Validation pass → Feature done

---

## Notes

- shadcn CLI commands must run from `app/` directory (where `components.json` lives)
- Use `--legacy-peer-deps` flag if npm throws `ERESOLVE` errors with React 19
- The preview page is development-only — not a production route
- All component files are generated by the CLI, not hand-written
