# Tasks: Dark Glass Teal Design Tokens & Typography

**Input**: Design documents from `/specs/002-design-tokens-typography/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, quickstart.md

**Tests**: Not requested — no test tasks included.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup

**Purpose**: Verify current state and ensure clean starting point

- [x] T001 Verify dev server runs cleanly with `npm run dev` in `app/` directory
- [x] T002 Verify existing prototype page loads at `/preview/fonts` — confirm no changes needed to `app/src/app/preview/fonts/page.js`

---

## Phase 2: User Story 1 — Design Token Foundation (Priority: P1) 🎯 MVP

**Goal**: Replace the default shadcn/ui zinc palette with all Dark Glass Teal color values as CSS custom properties so every component inherits the correct aesthetic automatically.

**Independent Test**: Open DevTools → inspect `:root` on `<html>` → confirm all Dark Glass Teal tokens exist (`--bg-0` through `--bg-3`, `--text-strong`/`--text-default`/`--text-muted`/`--text-faint`, `--accent-0` through `--accent-3`, border tokens, state tokens) and shadcn variables (`--background`, `--foreground`, `--primary`, etc.) map to the new palette.

### Implementation for User Story 1

- [x] T003 [US1] Replace the `:root` light-theme block in `app/src/app/globals.css` with Dark Glass Teal custom palette tokens — neutrals (`--bg-0: #131A1D` through `--bg-3: #243036`), text (`--text-strong: #C3C7CA`, `--text-default: #AAB2B6`, `--text-muted: #7F8A90`, `--text-faint: #5E6A71`), accents (`--accent-0: #A5BCC0`, `--accent-1: #6A9CA5`, `--accent-2: #65939C`, `--accent-3: #94AAAD`), borders (`--border-subtle: rgba(255,255,255,0.06)`, `--border-default: rgba(255,255,255,0.10)`, `--divider: rgba(255,255,255,0.05)`), states (`--focus-ring: rgba(106,156,165,0.45)`, `--hover-tint: rgba(165,188,192,0.06)`, `--active-surface: rgba(106,156,165,0.18)`)
- [x] T004 [US1] Map shadcn's expected CSS variables to Dark Glass Teal values in the same `:root` block in `app/src/app/globals.css` — `--background: #131A1D`, `--foreground: #AAB2B6`, `--card: #1B2326`, `--card-foreground: #AAB2B6`, `--popover: #202A2E`, `--popover-foreground: #AAB2B6`, `--primary: #6A9CA5`, `--primary-foreground: #131A1D`, `--secondary: #202A2E`, `--secondary-foreground: #AAB2B6`, `--muted: #202A2E`, `--muted-foreground: #7F8A90`, `--accent: rgba(106,156,165,0.18)`, `--accent-foreground: #C3C7CA`, `--destructive: #A55A5A`, `--border: rgba(255,255,255,0.06)`, `--input: rgba(255,255,255,0.08)`, `--ring: rgba(106,156,165,0.45)`. Also map sidebar variables and set chart colors to teal-palette-derived values.
- [x] T005 [US1] Remove the `.dark` class override block from `app/src/app/globals.css` — this is a dark-only theme, no toggle needed
- [x] T006 [US1] Verify all Tailwind utility classes (`bg-background`, `text-foreground`, `text-primary`, `border-border`, `ring-ring`) resolve to the new palette values — run dev server and check with DevTools

**Checkpoint**: All 25+ design tokens defined and accessible. Any component using shadcn token classes now renders in Dark Glass Teal.

---

## Phase 3: User Story 2 — Typography Setup (Priority: P1)

**Goal**: Load Inter as the default body font with a defined type scale so all text renders with the correct typeface, sizes, and weights.

**Independent Test**: Load any page → DevTools Computed tab → confirm `font-family` shows Inter. Apply type scale classes and confirm correct sizes render.

### Implementation for User Story 2

- [x] T007 [US2] Replace Geist font imports with Inter in `app/src/app/layout.js` — change `import { Geist, Geist_Mono } from "next/font/google"` to `import { Inter } from "next/font/google"`, instantiate as `const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })`, update `<body>` className to use `${inter.variable} antialiased`
- [x] T008 [US2] Update the `@theme inline` block in `app/src/app/globals.css` — change `--font-sans: var(--font-geist-sans)` to `--font-sans: var(--font-inter)` and remove `--font-mono: var(--font-geist-mono)` (or keep if mono font retained — spec says remove)
- [x] T009 [US2] Add type scale utility classes in a `@layer utilities` block in `app/src/app/globals.css` — `.text-page-title` (28px/1.75rem, weight 600), `.text-section-title` (15px/0.9375rem, weight 500), `.text-body` (13px/0.8125rem, weight 400), `.text-label` (11px/0.6875rem, weight 500, letter-spacing 0.025em)
- [x] T010 [US2] Verify Inter is the rendered font on all text — run dev server, inspect body computed font-family in DevTools, confirm no Geist or system default

**Checkpoint**: Inter renders on all text. Type scale classes available. No pure white (#FFFFFF) text visible.

---

## Phase 4: User Story 3 — Component Sampler Page (Priority: P2)

**Goal**: Create a living component sampler at `/preview` displaying every installed shadcn/ui component in all variants so the design system can be visually verified at a glance.

**Independent Test**: Navigate to `http://localhost:3000/preview` → see all installed shadcn components (Button, Card, Input) rendered with the Dark Glass Teal aesthetic on the atmospheric background.

### Implementation for User Story 3

- [x] T011 [US3] Create the component sampler page at `app/src/app/preview/page.js` — import Button from `@/components/ui/button`, Card/CardHeader/CardTitle/CardContent from `@/components/ui/card`, Input from `@/components/ui/input`. Structure as sections: Typography, Buttons, Cards, Inputs. Each section has a heading and renders all component variants.
- [x] T012 [US3] Add atmospheric background to `app/src/app/preview/page.js` — full-viewport vertical gradient from `--bg-0` to `--bg-1` as the page background, plus a radial-gradient vignette overlay (dark edges, transparent center) matching the prototype aesthetic
- [x] T013 [US3] Render Button section in `app/src/app/preview/page.js` — show all variants (default, secondary, ghost, outline, destructive) with labels, plus size variants (default, sm, lg) for the primary button
- [x] T014 [US3] Render Card section in `app/src/app/preview/page.js` — show a sample Card with CardHeader (title + description), CardContent (body text), and CardFooter with a Button
- [x] T015 [US3] Render Input section in `app/src/app/preview/page.js` — show default Input, Input with placeholder, and disabled Input
- [x] T016 [US3] Render Typography section in `app/src/app/preview/page.js` — show all four type scale levels (page-title, section-title, body, label) with example text demonstrating each
- [x] T017 [US3] Verify `/preview/fonts` prototype page still loads correctly at `app/src/app/preview/fonts/page.js` — no regressions from the new tokens or font changes

**Checkpoint**: `/preview` shows all components in Dark Glass Teal. `/preview/fonts` still works for comparison.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final validation across all stories

- [x] T018 Run `npm run dev` and confirm zero errors or warnings related to missing tokens or CSS variables
- [x] T019 Verify no pure white (#FFFFFF) text appears anywhere — check sampler page and prototype page in DevTools
- [x] T020 Run quickstart.md validation steps from `specs/002-design-tokens-typography/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — verify current state
- **US1 — Design Tokens (Phase 2)**: Depends on Setup — FOUNDATIONAL, blocks US2 and US3
- **US2 — Typography (Phase 3)**: Depends on US1 (tokens must be in `globals.css` before adding type scale alongside them)
- **US3 — Component Sampler (Phase 4)**: Depends on US1 + US2 (needs tokens and fonts in place to render correctly)
- **Polish (Phase 5)**: Depends on all user stories complete

### User Story Dependencies

- **US1 (P1)**: Foundational — must complete first. Modifies `globals.css` `:root` block.
- **US2 (P1)**: Depends on US1. Modifies `globals.css` (adds type scale, updates font mapping) and `layout.js`.
- **US3 (P2)**: Depends on US1 + US2. Creates new file `preview/page.js` — no file conflicts.

### Within Each User Story

- T003 → T004 → T005 (sequential edits to same file section in globals.css)
- T007 and T008 can be done together (different files) but T008 logically follows T007
- T011 → T012 through T016 (T012-T016 build on the page created in T011)

### Parallel Opportunities

- T001 and T002 can run in parallel (different verification tasks)
- T007 (layout.js) and T009 (globals.css type scale) could run in parallel if T008 is bundled with T007
- T013, T014, T015, T016 could theoretically run in parallel (different sections of the same file) but since they all edit `preview/page.js`, sequential is safer

---

## Parallel Example: User Story 3

```bash
# After T011 creates the page skeleton, component sections are independent:
# But since all edit the same file, execute sequentially:
T011 → T012 → T016 → T013 → T014 → T015 → T017
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup verification
2. Complete Phase 2: US1 — Design Token Foundation
3. **STOP and VALIDATE**: Inspect `:root` in DevTools, confirm all tokens present
4. The app now renders in Dark Glass Teal even without the sampler page

### Incremental Delivery

1. US1 → All components inherit new palette → Validate via DevTools
2. US2 → Inter font renders, type scale available → Validate computed styles
3. US3 → Visual sampler page confirms everything → Side-by-side with prototype
4. Polish → Final validation pass

---

## Notes

- All tasks edit files under `app/src/` — the Next.js source root
- T003-T005 are the critical foundation — get these right and everything cascades
- The sampler page (US3) is a new file with no conflicts — safest to implement last
- No test tasks included — verification is manual via DevTools and visual inspection per spec
- Keep functions under 70 lines per constitution (V. Lean Code) — the sampler page should use helper components or section functions if it grows large
