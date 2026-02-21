# Tasks: shadcn/ui Preview Component Expansion

**Input**: Design documents from `/specs/003-shadcn-preview-expansion/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, quickstart.md

**Tests**: No automated tests requested — verification is manual visual inspection + interactive behavior checks per quickstart.md.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app (Next.js)**: `app/src/` at repository root
- UI components: `app/src/components/ui/`
- Preview page: `app/src/app/preview/page.js`
- Preview shell: `app/src/app/preview/PreviewShell.js`
- Global CSS: `app/src/app/globals.css`

---

## Phase 1: Setup (Component Installation)

**Purpose**: Install all 12 shadcn/ui components via CLI and verify JavaScript output

- [x] T001 Run `npx shadcn@latest add badge select checkbox dialog table textarea label tabs tooltip sonner skeleton dropdown-menu` from `app/` directory to install all 12 components
- [x] T002 Verify all 12 new `.jsx` files exist in `app/src/components/ui/` (badge, select, checkbox, dialog, dropdown-menu, label, skeleton, sonner, table, tabs, textarea, tooltip) and zero `.tsx` files were created
- [x] T003 Run `cd app && npm run dev` to confirm the dev server starts without errors after installation

**Checkpoint**: All 12 components installed as `.jsx`, dev server runs clean

---

## Phase 2: Foundational (Preview Page Infrastructure)

**Purpose**: Set up the page-level prerequisites that ALL component sections depend on

**CRITICAL**: No section implementation can begin until this phase is complete

- [x] T004 Add `"use client"` directive at top of `app/src/app/preview/page.js` (before all imports) to enable onClick handlers for Toast and interactive demos
- [x] T005 Add `<Toaster />` import from `@/components/ui/sonner` and render it as last child inside the `data-theme` div in `app/src/app/preview/PreviewShell.js` — must be inside the theme wrapper so toasts inherit palette CSS variables
- [x] T006 Add all 12 component family imports and Lucide icon imports (Info, MoreHorizontal) to `app/src/app/preview/page.js` — see plan.md section 1.3 for full import list

**Checkpoint**: Foundation ready — preview page loads with "use client", Toaster mounted, all imports resolved without errors

---

## Phase 3: User Story 1 — Tier 1 Components for Phase 2 Readiness (Priority: P1) MVP

**Goal**: Install and preview the 7 Tier 1 components (Badge, Label, Textarea, Checkbox, Select, Table, Dialog) with realistic reentry-themed content, each in its own `<section>` following the `SectionHeading` pattern.

**Independent Test**: Load `/preview`, scroll through Tier 1 sections, toggle all 3 palettes. Each component should display reentry-themed data and respond to palette changes.

### Implementation for User Story 1

- [x] T007 [P] [US1] Create `BadgeSection` function in `app/src/app/preview/page.js` — three groups: status badges (Active as default, Needs Review as secondary, Archived as destructive variant), category tags (Housing, Employment, Legal Aid as outline variant), link health indicators (green/yellow/red using inline styles with semantic colors)
- [x] T008 [P] [US1] Create `LabelSection` function in `app/src/app/preview/page.js` — Label paired with Input ("Resource Name" field), Label paired with Checkbox ("Show archived resources")
- [x] T009 [P] [US1] Create `TextareaSection` function in `app/src/app/preview/page.js` — default textarea with placeholder "Describe the resource and services offered...", disabled textarea pre-filled with sample resource description text
- [x] T010 [P] [US1] Create `CheckboxSection` function in `app/src/app/preview/page.js` — standalone checkbox with label, grouped set of 3–4 checkboxes (Housing, Employment, Legal Aid, Mental Health) simulating category filter
- [x] T011 [P] [US1] Create `SelectSection` function in `app/src/app/preview/page.js` — Location filter dropdown (Seattle, Bellevue, Kent, Federal Way, Tacoma) and Status filter dropdown (Active, Needs Review, Archived, All)
- [x] T012 [P] [US1] Create `TableSection` function in `app/src/app/preview/page.js` — 4–5 rows × 4 columns (Resource Name, Category, Status, Last Verified) with hardcoded reentry-domain data (Pioneer Human Services / Employment / Active / 2026-01-15, DESC / Housing / Needs Review / 2025-11-02, etc.). Extract sample data array as a constant above the function to keep render under 70 lines
- [x] T013 [P] [US1] Create `DialogSection` function in `app/src/app/preview/page.js` — Button trigger "Delete Resource" → modal with DialogHeader title "Confirm Deletion", DialogDescription "Are you sure you want to archive Pioneer Human Services? This action can be reversed.", DialogFooter with Cancel (outline variant) and Archive (destructive variant) buttons
- [x] T014 [US1] Add all 7 Tier 1 section components (BadgeSection, LabelSection, TextareaSection, CheckboxSection, SelectSection, TableSection, DialogSection) to the `PreviewPage` render inside the existing `<div className="flex flex-col gap-12">` after the 4 existing sections, in the order: Badge → Label → Textarea → Checkbox → Select → Table → Dialog

**Checkpoint**: All 7 Tier 1 sections render on `/preview`, interactive components (Select, Checkbox, Dialog) respond to clicks, all sections theme correctly across 3 palettes

---

## Phase 4: User Story 2 — Tier 2 Components for Phases 3–4 Readiness (Priority: P2)

**Goal**: Install and preview the 5 Tier 2 components (Tabs, Tooltip, Toast, Skeleton, Dropdown Menu) with realistic reentry-themed content and full interactivity.

**Independent Test**: Load `/preview`, navigate to Tier 2 sections, interact with each — switch tabs, hover tooltip, trigger toasts, observe skeletons, open dropdown menu.

### Implementation for User Story 2

- [x] T015 [P] [US2] Create `TabsSection` function in `app/src/app/preview/page.js` — 3 tabs: "Details" (resource description paragraph), "Referrals" (3 referral entries with client name + date), "History" (3 status change log entries with timestamp + action)
- [x] T016 [P] [US2] Create `TooltipSection` function in `app/src/app/preview/page.js` — TooltipProvider wrapping a Button with Info icon, tooltip content: "Green = verified within 7 days. Yellow = last checked 8–30 days ago. Red = broken or unreachable."
- [x] T017 [P] [US2] Create `DropdownMenuSection` function in `app/src/app/preview/page.js` — Button trigger "Actions" with MoreHorizontal icon → menu with DropdownMenuLabel "Resource Actions", items: Edit Resource, Copy Link, Archive, DropdownMenuSeparator, Delete (with `className` for destructive text color)
- [x] T018 [P] [US2] Create `ToastSection` function in `app/src/app/preview/page.js` — import `toast` from `sonner`, two buttons: "Approve Resource" (onClick calls `toast.success("Resource approved and published")`) and "Reject Resource" (onClick calls `toast.error("Resource rejected and removed from inbox")`)
- [x] T019 [P] [US2] Create `SkeletonSection` function in `app/src/app/preview/page.js` — card-shaped skeleton (large rectangle + 3 text line skeletons of varying widths) and 3 table-row skeletons (4 cells each with varying widths) for loading state preview
- [x] T020 [US2] Add all 5 Tier 2 section components (TabsSection, TooltipSection, DropdownMenuSection, ToastSection, SkeletonSection) to the `PreviewPage` render after the Tier 1 sections, in the order: Tabs → Tooltip → Dropdown Menu → Toast → Skeleton

**Checkpoint**: All 5 Tier 2 sections render, all interactive components respond correctly (tabs switch, tooltip shows, toasts fire, dropdown opens), skeleton animations visible

---

## Phase 5: User Story 3 — Theme Consistency & Yass Glow Verification (Priority: P1)

**Goal**: Verify all 12 new components theme correctly across all 3 palettes and the Yass hover glow extends to new interactive trigger elements.

**Independent Test**: Toggle theme switcher on `/preview` and visually inspect each of the 12 new sections under all 3 palettes. Verify Yass glow on Dialog/Dropdown/Toast trigger buttons.

### Implementation for User Story 3

- [x] T021 [US3] Visual verification: load `/preview` under Dark Glass Teal (default), scroll through all 16 sections, confirm colors/borders/backgrounds use teal palette tokens — note any components that don't adapt
- [x] T022 [US3] Visual verification: toggle to Warm Parchment, scroll through all 16 sections, confirm adaptation — especially check Badge health indicator colors remain distinguishable on light background
- [x] T023 [US3] Visual verification: toggle to Yass Girl, verify hover glow effect appears on Dialog trigger button, Dropdown trigger button, and Toast trigger buttons (these use `<Button>` with `data-slot="button"` so existing CSS should cover them)
- [x] T024 [US3] If Select trigger or Tabs trigger look flat under Yass theme, add optional glow rules to `app/src/app/globals.css` inside `@layer base` block: `[data-theme="yass"] [data-slot="select-trigger"]:hover` and `[data-theme="yass"] [data-slot="tabs-trigger"][data-state="active"]` with pink jade box-shadow — skip if they already look good
- [x] T025 [US3] Verify all 7 interactive components work under each palette: Dialog open/close, Select dropdown, Tabs switch, Checkbox toggle, Tooltip hover, Toast fire, Dropdown open — confirm no broken interactions after theme switch

**Checkpoint**: All 36 section-palette combinations verified, Yass glow confirmed on interactive triggers, no visual regressions

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final cleanup and validation across all stories

- [x] T026 Check browser console for React warnings or errors on `/preview` page — fix any issues
- [x] T027 Verify each section function in `app/src/app/preview/page.js` is under 70 lines per Constitution V (Lean Code) — extract sample data constants if any function exceeds limit
- [x] T028 Run through quickstart.md verification steps end-to-end as final acceptance check

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 completion — BLOCKS all user stories
- **US1 (Phase 3)**: Depends on Phase 2 completion
- **US2 (Phase 4)**: Depends on Phase 2 completion — can run in parallel with US1
- **US3 (Phase 5)**: Depends on BOTH Phase 3 and Phase 4 completion (needs all sections to exist for visual verification)
- **Polish (Phase 6)**: Depends on Phase 5 completion

### User Story Dependencies

- **US1 (P1)**: Can start after Foundational — no dependency on other stories
- **US2 (P2)**: Can start after Foundational — no dependency on US1 (parallel opportunity)
- **US3 (P1)**: Depends on US1 AND US2 — cross-cutting verification of all components

### Within Each User Story

- All section creation tasks within US1 are marked [P] — they edit different functions in the same file but are independent sections
- All section creation tasks within US2 are marked [P] — same pattern
- The final "add to render" task (T014, T020) depends on all section functions being created first

### Parallel Opportunities

- T007–T013 (US1 sections) can all run in parallel — each creates an independent function
- T015–T019 (US2 sections) can all run in parallel — same pattern
- US1 and US2 can run in parallel after Phase 2 completes (if team capacity allows)
- T021–T025 (US3 verification) must run sequentially (visual inspection per palette)

---

## Parallel Example: User Story 1

```bash
# Launch all Tier 1 section creation tasks in parallel:
Task: "Create BadgeSection in app/src/app/preview/page.js"
Task: "Create LabelSection in app/src/app/preview/page.js"
Task: "Create TextareaSection in app/src/app/preview/page.js"
Task: "Create CheckboxSection in app/src/app/preview/page.js"
Task: "Create SelectSection in app/src/app/preview/page.js"
Task: "Create TableSection in app/src/app/preview/page.js"
Task: "Create DialogSection in app/src/app/preview/page.js"

# Then sequentially:
Task: "Add all 7 sections to PreviewPage render"
```

---

## Parallel Example: User Story 2

```bash
# Launch all Tier 2 section creation tasks in parallel:
Task: "Create TabsSection in app/src/app/preview/page.js"
Task: "Create TooltipSection in app/src/app/preview/page.js"
Task: "Create DropdownMenuSection in app/src/app/preview/page.js"
Task: "Create ToastSection in app/src/app/preview/page.js"
Task: "Create SkeletonSection in app/src/app/preview/page.js"

# Then sequentially:
Task: "Add all 5 sections to PreviewPage render"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (install components)
2. Complete Phase 2: Foundational ("use client", Toaster, imports)
3. Complete Phase 3: User Story 1 (7 Tier 1 sections)
4. **STOP and VALIDATE**: Toggle all 3 palettes, test interactivity
5. This gives a functional preview of all Phase 2-blocking components

### Incremental Delivery

1. Setup + Foundational → all components installed, page infrastructure ready
2. Add US1 (Tier 1) → Test independently → 7 new sections on preview (MVP!)
3. Add US2 (Tier 2) → Test independently → 5 more sections on preview
4. Run US3 (verification) → Confirm theme consistency across all 36 combos
5. Polish → Console clean, function sizes compliant, quickstart validated

### Single Developer Strategy (Recommended)

Since all sections edit the same file (`page.js`), the most practical approach is:
1. Phase 1 + 2 sequentially
2. US1 sections sequentially (T007–T014) — writing functions one at a time in the same file
3. US2 sections sequentially (T015–T020)
4. US3 verification (T021–T025)
5. Polish (T026–T028)

---

## Notes

- [P] tasks = independent functions, but all in the same file — practical parallelism is limited to team scenarios
- All preview content uses hardcoded reentry-themed data — no API calls
- Constitution V compliance: keep each section function under 70 lines, extract data constants if needed
- The Toaster MUST be inside the `data-theme` div in PreviewShell for correct palette inheritance
- Badge health indicators use inline styles (not palette variables) so green/yellow/red remain semantic across themes
