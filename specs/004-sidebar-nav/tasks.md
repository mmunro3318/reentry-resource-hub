# Tasks: Sidebar Navigation

**Input**: Design documents from `/specs/004-sidebar-nav/`
**Prerequisites**: plan.md (required), spec.md (required), research.md

**Tests**: Not requested — no test tasks included.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `app/src/` — Next.js App Router structure
- Components: `app/src/components/`
- UI primitives: `app/src/components/ui/`
- Hooks: `app/src/hooks/`
- Preview page: `app/src/app/preview/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install shadcn/ui sidebar component and its dependencies

- [x] T001 Install shadcn/ui sidebar component via CLI (`npx shadcn@latest add sidebar`) — generates `app/src/components/ui/sidebar.jsx` and `app/src/hooks/use-mobile.jsx`

**Checkpoint**: `sidebar.jsx` and `use-mobile.jsx` exist and export all sidebar primitives

---

## Phase 2: User Story 1 - Navigate Between App Sections via Sidebar (Priority: P1) 🎯 MVP

**Goal**: Display a vertical sidebar on the left side of the preview page with 5 labeled navigation items (Resources, Inbox, Clients, Referrals, Settings), each showing an icon and text label. Sidebar uses push layout.

**Independent Test**: Load `/preview` page and confirm sidebar appears on the left with all 5 nav items displaying icons and text labels. Main content is pushed to the right.

### Implementation for User Story 1

- [x] T002 [US1] Create AppSidebar component in `app/src/components/app-sidebar.jsx` — define static NAV_ITEMS array with label/icon/href for 5 sections (Resources=Package, Inbox=Inbox, Clients=Users, Referrals=ArrowRightLeft, Settings=Settings from lucide-react). Render `<Sidebar collapsible="icon">` containing `SidebarContent` > `SidebarGroup` > `SidebarMenu` with `SidebarMenuItem` + `SidebarMenuButton` for each item. Text labels use `<span>` elements.
- [x] T003 [US1] Modify `app/src/app/preview/PreviewShell.js` — wrap children in `SidebarProvider`, place `<AppSidebar />` before the main content area. Main content becomes a flex child inside `<main>` that fills remaining space (push layout). Preserve existing theme toggle, vignette overlay, and Toaster.

**Checkpoint**: Preview page shows sidebar on the left with 5 labeled nav items. Content is pushed right. All three themes render without artifacts.

---

## Phase 3: User Story 2 & 3 - Collapse/Expand Sidebar Toggle (Priority: P1)

**Goal**: Add a single toggle button at the bottom of the sidebar that collapses it to icon-only mode and expands it back to full width. Transition is smooth (<300ms).

**Independent Test**: Click the toggle button at the bottom of the sidebar — sidebar collapses to icons only. Click again — sidebar expands with labels restored. Verify in all three themes.

**Note**: User Stories 2 (collapse) and 3 (expand) are implemented by the same toggle control and are combined here as they share a single mechanism.

### Implementation for User Stories 2 & 3

- [x] T004 [US2] [US3] Add toggle button to `SidebarFooter` in `app/src/components/app-sidebar.jsx` — create a footer section with a button that calls `toggleSidebar` from the `useSidebar()` hook. Use a chevron icon (e.g., `ChevronsLeft` from lucide-react) that visually indicates collapse/expand direction. Ensure the button remains visible and accessible in both expanded and collapsed states. Verify collapse/expand transition completes in under 300ms (FR-009/SC-004).

**Checkpoint**: Toggle button appears at the bottom of the sidebar. Clicking collapses to icon-only; clicking again expands with labels. Transition is smooth. Works across all three themes.

---

## Phase 4: Polish & Cross-Cutting Concerns

**Purpose**: Visual verification and any adjustments across themes

- [x] T005 Visually verify sidebar renders correctly in all three themes (dark, light, yass) — check sidebar background, text color, icon color, hover states, active states, border, and toggle button styling. Fix any theme-specific issues in `app/src/app/globals.css` if needed.
- [x] T006 Verify push layout behavior — confirm main content area resizes smoothly when sidebar collapses/expands. Ensure no layout shift or overflow issues with existing preview page content.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **User Story 1 (Phase 2)**: Depends on Setup (T001) — T002 and T003 are sequential (T002 creates component, T003 integrates it)
- **User Stories 2 & 3 (Phase 3)**: Depends on Phase 2 completion (sidebar must exist before adding toggle)
- **Polish (Phase 4)**: Depends on Phase 3 completion

### Task Dependencies

```
T001 → T002 → T003 → T004 → T005, T006
                                  ↑ parallel
```

- T001: Install sidebar component (no deps)
- T002: Create AppSidebar (depends on T001)
- T003: Integrate into PreviewShell (depends on T002)
- T004: Add toggle button (depends on T003)
- T005, T006: Polish tasks (depend on T004, can run in parallel)

### Parallel Opportunities

- T005 and T006 can run in parallel (different concerns: theming vs layout)
- No other parallelism — tasks are sequential due to file dependencies

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Install sidebar component
2. Complete Phase 2: Create AppSidebar + integrate into PreviewShell
3. **STOP and VALIDATE**: Sidebar visible with labeled nav items, push layout works
4. Proceed to Phase 3 for collapse/expand functionality

### Full Delivery

1. Phase 1: Setup (~1 task)
2. Phase 2: Sidebar + integration (~2 tasks)
3. Phase 3: Toggle button (~1 task)
4. Phase 4: Polish (~2 tasks)
5. Total: 6 tasks, linear execution

---

## Notes

- shadcn CLI generates `.jsx` files when `"tsx": false` is set in `components.json` — verify output format
- The `collapsible="icon"` prop on `<Sidebar>` enables the collapse behavior — text labels are hidden via `group-data-[collapsible=icon]:hidden` class built into shadcn
- All `--sidebar-*` CSS variables are already defined in `globals.css` for all three themes — no CSS changes expected
- Keep AppSidebar component under 70 lines per constitution (Principle V: Lean Code)
- Nav items use `href="#"` — non-functional links for preview page demo
