# Tasks: Theme-Aware Logo & Favicon

**Input**: Design documents from `/specs/006-theme-logo/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, quickstart.md

**Tests**: No automated tests requested. Verification is manual/visual per quickstart.md.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app (Next.js)**: `app/src/` for source, `app/public/` for static assets

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create directory structure and prepare image asset locations

- [ ] T001 Create `app/public/images/` directory for optimized logo assets

---

## Phase 2: Foundational (Image Asset Preparation)

**Purpose**: Process source images into web-optimized assets. All user stories depend on having the correct images in place.

**⚠️ CRITICAL**: US1 and US3 cannot begin until these optimized logos are ready. US2 (favicon) is independent — it works from source images directly and can run in parallel. Use Antigravity's image generation to process these.

- [ ] T002 [P] Generate optimized full logo for dark theme: resize `dark-logo.png` (repo root, ~7.5MB) to consistent landscape dimensions (~240px wide), preserve transparent background, output <100KB to `app/public/images/logo-dark.png`
- [ ] T003 [P] Generate optimized full logo for light theme: resize `light-logo.png` (repo root, ~7.5MB) to same dimensions as T002, preserve transparent background, output <100KB to `app/public/images/logo-light.png`
- [ ] T004 [P] Generate optimized full logo for yass theme: resize `yass-logo.png` (repo root, ~7.5MB) to same dimensions as T002, preserve transparent background, output <100KB to `app/public/images/logo-yass.png`
- [ ] T005 Verify all three optimized logos have identical dimensions and transparent backgrounds — if not, re-generate to match

**Checkpoint**: Three optimized logo PNGs in `app/public/images/`, all same dimensions, all <100KB, all transparent

---

## Phase 3: User Story 1 - Theme-Aware Logo Display (Priority: P1) 🎯 MVP

**Goal**: Display the correct "Re-Agents" logo in the sidebar header, switching variants when the theme changes, with click-to-home navigation.

**Independent Test**: Open the app at `/preview`, cycle through dark/light/yass themes using the theme toggle button, and verify the logo in the sidebar header changes to match each theme. Click the logo and verify it navigates to `/`.

### Implementation for User Story 1

- [ ] T006 [US1] Create `app/src/components/logo.jsx` — theme-aware logo component:
  - `"use client"` directive
  - `useState` for `theme` (default: `"dark"`) and `imageError` (default: `false`)
  - `useEffect` with `MutationObserver` on `document.documentElement` to watch `data-theme` attribute changes; read initial value on mount; clean up observer on unmount
  - Theme-to-image mapping object: `{ dark: "/images/logo-dark.png", light: "/images/logo-light.png", yass: "/images/logo-yass.png" }`
  - Fallback: if theme value not in mapping, default to `"dark"`
  - Reset `imageError` to `false` when theme changes (new image should get a fresh load attempt)
  - Render: `<Link href="/">` wrapping an `<img>` with `alt="Re-Agents"`, fixed height (e.g., `h-8`), `width: auto` to preserve aspect ratio
  - `onError` handler on `<img>`: set `imageError = true`, render `<span>Re-Agents</span>` text fallback instead of the image
  - Keep component under 70 lines (Constitution V: Lean Code)

- [ ] T007 [US1] Modify `app/src/components/app-sidebar.jsx` — integrate logo into sidebar header:
  - Add `SidebarHeader` to imports from `@/components/ui/sidebar`
  - Import `Logo` from `@/components/logo`
  - Add `<SidebarHeader>` as the first child inside `<Sidebar>`, before `<SidebarContent>`
  - Place `<Logo />` inside `<SidebarHeader>`
  - Ensure logo has appropriate padding/alignment within the sidebar header (use `className` on SidebarHeader if needed)

- [ ] T008 [US1] Visual verification — start dev server (`cd app && npm run dev`), open `/preview` page in browser:
  - Confirm logo appears at top of sidebar in dark theme
  - Toggle to light theme — confirm logo swaps to light variant
  - Toggle to yass theme — confirm logo swaps to yass variant
  - Confirm no layout shift or flash during swap
  - Click logo — confirm navigation to `/`
  - Intentionally break an image path in dev tools — confirm "Re-Agents" text fallback appears

**Checkpoint**: Logo displays correctly in sidebar header across all three themes, swaps on toggle, links to home, shows fallback on error

---

## Phase 4: User Story 2 - Browser Tab Favicon (Priority: P2)

**Goal**: Display a beaker favicon (from yass theme) in the browser tab.

**Independent Test**: Open the app in a browser and verify the tab shows a pink/purple beaker icon. Bookmark the page and verify the favicon appears in bookmarks.

### Implementation for User Story 2

- [ ] T009 [P] [US2] Generate favicon from yass-logo.png: use Antigravity's image generation to crop just the beaker portion (no text) from `yass-logo.png` (repo root), then generate `app/src/app/favicon.ico` (multi-size: 16x16 + 32x32) — beaker should be recognizable at tiny sizes
- [ ] T010 [P] [US2] Generate PNG icon from yass-logo.png: crop the beaker portion and output as `app/src/app/icon.png` (32x32, transparent background)

- [ ] T011 [US2] Visual verification — open app in browser, confirm:
  - Beaker icon appears in the browser tab
  - Icon is recognizable (not blurry or cut off)
  - Bookmark the page — favicon appears in bookmark list

**Checkpoint**: Favicon visible in browser tab and bookmarks across major browsers

---

## Phase 5: User Story 3 - Collapsed Nav Logo (Priority: P3 — Stretch)

**Goal**: When the sidebar collapses, the logo switches from the full logo (beaker + text) to a beaker-only icon that fits the narrow collapsed width.

**Independent Test**: Open `/preview`, click the sidebar collapse button, and verify the logo shrinks to just the beaker icon. Expand the sidebar and verify the full logo returns. Toggle themes while collapsed to verify icon-only variants also theme-switch.

### Implementation for User Story 3

- [ ] T012 [P] [US3] Generate beaker-only icon for dark theme: crop just the beaker from `dark-logo.png` (repo root), output as square (~48x48px or sidebar icon size), transparent background, <50KB to `app/public/images/icon-dark.png`
- [ ] T013 [P] [US3] Generate beaker-only icon for light theme: crop just the beaker from `light-logo.png` (repo root), same dimensions as T012, to `app/public/images/icon-light.png`
- [ ] T014 [P] [US3] Generate beaker-only icon for yass theme: crop just the beaker from `yass-logo.png` (repo root), same dimensions as T012, to `app/public/images/icon-yass.png`

- [ ] T015 [US3] Update `app/src/components/logo.jsx` — add collapsed mode:
  - Add icon-only mapping object: `{ dark: "/images/icon-dark.png", light: "/images/icon-light.png", yass: "/images/icon-yass.png" }`
  - Accept `collapsed` prop (boolean, default `false`)
  - When `collapsed` is `true`, use icon-only mapping instead of full logo mapping
  - Render icon-only variant with square dimensions (e.g., `h-8 w-8`) and `object-contain`
  - Add CSS transition on the `<img>` for smooth size change (e.g., `transition-all duration-200`)
  - Keep component under 70 lines (refactor if needed)

- [ ] T016 [US3] Update `app/src/components/app-sidebar.jsx` — pass collapse state to logo:
  - The `useSidebar()` hook already provides `state` ("expanded" | "collapsed") — it's already destructured in the component
  - Pass `collapsed={state === "collapsed"}` prop to `<Logo />`

- [ ] T017 [US3] Visual verification — open `/preview`, test collapse behavior:
  - Click collapse button — logo transitions smoothly to beaker-only icon
  - Click expand — logo transitions back to full logo
  - While collapsed, toggle themes — icon-only variant changes to match theme
  - Verify icon fits within collapsed sidebar width without overflow

**Checkpoint**: Collapsed sidebar shows theme-aware beaker-only icon with smooth transitions

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final verification across all stories working together

- [ ] T018 Full integration verification: cycle through all three themes in both expanded and collapsed sidebar states (6 combinations), confirm correct image for every combination
- [ ] T019 Run quickstart.md verification checklist in `specs/006-theme-logo/quickstart.md` — confirm all items pass

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 — BLOCKS user story 1
- **User Story 1 (Phase 3)**: Depends on Phase 2 (needs optimized full logos)
- **User Story 2 (Phase 4)**: No dependency on Phase 2 or Phase 3 — can run in parallel with US1 (uses source images directly, not optimized logos)
- **User Story 3 (Phase 5)**: Depends on Phase 3 completion (extends the logo component created in US1)
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Depends on Foundational (Phase 2) only — no cross-story dependencies
- **User Story 2 (P2)**: Independent — can start after Phase 1 setup (only needs source images + output directories)
- **User Story 3 (P3 — Stretch)**: Depends on User Story 1 (extends `logo.jsx` and `app-sidebar.jsx` created/modified in US1)

### Within Each User Story

- Image assets before component code
- Component creation before integration into sidebar
- Implementation before visual verification

### Parallel Opportunities

- **Phase 2**: T002, T003, T004 can all run in parallel (independent image files)
- **Phase 3 + Phase 4**: US1 and US2 can run in parallel (no shared files between them)
- **Phase 5**: T012, T013, T014 can all run in parallel (independent image files)

---

## Parallel Example: Foundational Phase

```
# Launch all image optimizations together:
Task: "Generate optimized dark logo to app/public/images/logo-dark.png"
Task: "Generate optimized light logo to app/public/images/logo-light.png"
Task: "Generate optimized yass logo to app/public/images/logo-yass.png"
```

## Parallel Example: US1 + US2

```
# After foundational phase, these can run simultaneously:
# Stream A (US1): T006 → T007 → T008
# Stream B (US2): T009 + T010 → T011
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (create directories)
2. Complete Phase 2: Foundational (optimize 3 full logo images)
3. Complete Phase 3: User Story 1 (logo component + sidebar integration)
4. **STOP and VALIDATE**: Theme-aware logo works in all three themes
5. This delivers the core brand identity feature

### Incremental Delivery

1. Phase 1 + Phase 2 → Image assets ready
2. Phase 3: User Story 1 → Theme-aware logo in sidebar → **MVP!**
3. Phase 4: User Story 2 → Favicon in browser tab → **Enhanced**
4. Phase 5: User Story 3 → Collapsed nav icon → **Polished (Stretch)**
5. Phase 6: Polish → Full verification → **Complete**

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- All image processing tasks should use Antigravity's built-in image generation — do not use CLI tools like sharp or ImageMagick
- Source images are at the **repo root** (not in `app/`): `dark-logo.png`, `light-logo.png`, `yass-logo.png`
- Logo component must stay under 70 lines per Constitution V (Lean Code)
- Theme detection uses MutationObserver on `data-theme` attribute per research.md decision R1
- Favicon uses Next.js file-based convention per research.md decision R4
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
