# Implementation Plan: shadcn/ui Preview Component Expansion

**Branch**: `003-shadcn-preview-expansion` | **Date**: 2026-02-20 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/003-shadcn-preview-expansion/spec.md`

## Summary

Install 12 shadcn/ui components (Badge, Select, Checkbox, Dialog, Table, Textarea, Label, Tabs, Tooltip, Sonner/Toast, Skeleton, Dropdown Menu) and add interactive preview sections to the existing `/preview` sampler page. All components use JavaScript mode, theme correctly across 3 palettes, and display realistic reentry-domain content.

## Technical Context

**Language/Version**: JavaScript ES6+, Node.js, Next.js 16.1.6, React 19.2.3
**Primary Dependencies**: shadcn/ui (new-york style, `"tsx": false`), Radix UI (unified `radix-ui` package), Sonner (toast library, new dependency via shadcn), Lucide React (icons)
**Storage**: N/A — no data layer for this feature
**Testing**: Manual visual verification across 3 palettes + interactive behavior checks
**Target Platform**: Web (localhost:3000, dev preview only)
**Project Type**: Web application (Next.js App Router)
**Performance Goals**: Preview page loads in < 3 seconds with all 16 sections (4 existing + 12 new)
**Constraints**: Zero TypeScript files, all `.jsx`, Tailwind v4 CSS variable syntax only
**Scale/Scope**: Single page (`/preview`), 12 new component sections, ~400-500 new lines in page.js

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Pure JavaScript | PASS | All components installed with `"tsx": false`, `.jsx` output |
| II. SQLite Direct | N/A | No data layer in this feature |
| III. Single Deployment | PASS | No new routes or API endpoints |
| IV. n8n Automation | N/A | No AI processing or workflows |
| V. Lean Code | PASS | Each section function is ~15-30 lines; page.js will be large but sections are independent functions (mark for refactor if > 70 lines per function) |
| VI. Safe Data | N/A | No database operations |

All gates pass. No violations to justify.

## Project Structure

### Documentation (this feature)

```text
specs/003-shadcn-preview-expansion/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── quickstart.md        # Phase 1 output
└── checklists/
    └── requirements.md  # Spec quality checklist
```

### Source Code (repository root)

```text
app/
├── src/
│   ├── app/
│   │   ├── globals.css              # Modified: optional Yass glow rules for Select/Tabs triggers
│   │   ├── layout.js                # Unchanged
│   │   └── preview/
│   │       ├── PreviewShell.js      # Modified: add Sonner <Toaster /> provider
│   │       └── page.js              # Modified: add 12 new section components + imports
│   └── components/
│       └── ui/
│           ├── badge.jsx            # New (shadcn CLI)
│           ├── button.jsx           # Existing
│           ├── card.jsx             # Existing
│           ├── checkbox.jsx         # New (shadcn CLI)
│           ├── dialog.jsx           # New (shadcn CLI)
│           ├── dropdown-menu.jsx    # New (shadcn CLI)
│           ├── input.jsx            # Existing
│           ├── label.jsx            # New (shadcn CLI)
│           ├── select.jsx           # New (shadcn CLI)
│           ├── skeleton.jsx         # New (shadcn CLI)
│           ├── sonner.jsx           # New (shadcn CLI — Toaster wrapper)
│           ├── table.jsx            # New (shadcn CLI)
│           ├── tabs.jsx             # New (shadcn CLI)
│           ├── textarea.jsx         # New (shadcn CLI)
│           └── tooltip.jsx          # New (shadcn CLI)
```

**Structure Decision**: All new files go into the existing `app/src/components/ui/` directory alongside the 3 existing components. No new directories needed. The preview page remains at `app/src/app/preview/page.js`.

---

## Phase 0: Research

### R1: shadcn CLI Batch Install

**Decision**: Install all 12 components in a single batch command.
**Rationale**: shadcn's `add` command resolves internal dependencies automatically. No component in this set depends on another being installed first. Sonner is a special case — `npx shadcn@latest add sonner` installs both the `sonner` npm package and generates a `sonner.jsx` wrapper.
**Command**:
```bash
cd app && npx shadcn@latest add badge select checkbox dialog table textarea label tabs tooltip sonner skeleton dropdown-menu
```

### R2: Sonner Toaster Provider Placement

**Decision**: Mount `<Toaster />` inside `PreviewShell.js`, not `layout.js`.
**Rationale**: The Toaster should be scoped to the preview page. Placing it in `layout.js` would mount it globally for the entire app, which is premature — production toast placement is a future decision. Placing it inside `PreviewShell` keeps it contained within the `data-theme` context, so toast notifications inherit the active palette's CSS variables.

### R3: "use client" Requirement for Toast Section

**Decision**: Extract a `ToastSection` client component directly in `page.js` (with `"use client"` at the top of page.js), rather than keeping the page as a server component.
**Rationale**: The Toast demo requires calling `toast()` from an `onClick` handler, which is only valid in client components. Other interactive components (Dialog, Select, Tabs, DropdownMenu, Checkbox, Tooltip) are Radix-based and manage their own state internally — they work fine rendered from a server component. However, since this is a dev-only preview page with zero data fetching, making the entire page "use client" is the simplest approach and avoids splitting components across files. The page already imports `PreviewShell` which is "use client".

### R4: Yass Hover Glow Coverage

**Decision**: Dialog, Dropdown Menu, and Toast trigger buttons get glow automatically via existing `[data-slot="button"]` CSS rule. Optionally add glow rules for Select trigger and Tabs trigger.
**Rationale**: All trigger buttons in the spec (Dialog, Dropdown, Toast) use the `<Button>` component, which renders with `data-slot="button"`. The existing Yass CSS rule `[data-theme="yass"] [data-slot="button"]:hover { box-shadow: ... }` covers them automatically. The Select trigger (`data-slot="select-trigger"`) and Tabs trigger (`data-slot="tabs-trigger"`) have their own data-slots and won't get glow unless new CSS rules are added. These are optional enhancements — add them only if they look good visually.

### R5: Section Ordering and Grouping

**Decision**: Keep all 12 as separate sections following the existing `SectionHeading` pattern. Order: simple display → form controls → data display → overlays/feedback → loading states.
**Rationale**: The spec requires "Each component gets its own `<section>`." Grouping (e.g., Label + Textarea + Checkbox as "Form Controls") would violate this. However, sections can be logically ordered for a natural reading flow. The user's input suggested grouping as optional — keep standalone sections but order them logically.

**Section order on `/preview` page** (existing sections first, then new):

| # | Section | Type | Tier |
|---|---------|------|------|
| 1 | Typography | Existing | — |
| 2 | Buttons | Existing | — |
| 3 | Cards | Existing | — |
| 4 | Inputs | Existing | — |
| 5 | **Badge** | New — display | Tier 1 |
| 6 | **Label** | New — form primitive | Tier 1 |
| 7 | **Textarea** | New — form input | Tier 1 |
| 8 | **Checkbox** | New — form control | Tier 1 |
| 9 | **Select** | New — form control | Tier 1 |
| 10 | **Table** | New — data display | Tier 1 |
| 11 | **Dialog** | New — overlay | Tier 1 |
| 12 | **Tabs** | New — navigation | Tier 2 |
| 13 | **Tooltip** | New — overlay hint | Tier 2 |
| 14 | **Dropdown Menu** | New — overlay menu | Tier 2 |
| 15 | **Toast (Sonner)** | New — feedback | Tier 2 |
| 16 | **Skeleton** | New — loading state | Tier 2 |

---

## Phase 1: Design

### 1.1 Component Installation

Single batch command from `app/` directory:

```bash
npx shadcn@latest add badge select checkbox dialog table textarea label tabs tooltip sonner skeleton dropdown-menu
```

This generates 12 new `.jsx` files in `app/src/components/ui/` and installs `sonner` as an npm dependency. All files are JavaScript (not TypeScript) due to `"tsx": false` in `components.json`.

**Post-install verification**: Confirm all 12 files exist as `.jsx` and no `.tsx` files were created.

### 1.2 Toaster Provider Setup

Modify `PreviewShell.js` to import and render the Sonner `<Toaster />` component inside the `data-theme` wrapper:

```
Import { Toaster } from "@/components/ui/sonner"
Add <Toaster /> as last child inside the data-theme div, before closing </div>
```

The Toaster must be INSIDE the `data-theme` div so it inherits the active palette's CSS variables.

### 1.3 Preview Page Modifications

**File**: `app/src/app/preview/page.js`

Add `"use client"` directive at top of file.

**New imports** (12 component families):
- Badge from `@/components/ui/badge`
- Select, SelectContent, SelectItem, SelectTrigger, SelectValue from `@/components/ui/select`
- Checkbox from `@/components/ui/checkbox`
- Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger from `@/components/ui/dialog`
- Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow from `@/components/ui/table`
- Textarea from `@/components/ui/textarea`
- Label from `@/components/ui/label`
- Tabs, TabsContent, TabsList, TabsTrigger from `@/components/ui/tabs`
- Tooltip, TooltipContent, TooltipProvider, TooltipTrigger from `@/components/ui/tooltip`
- toast from `sonner`
- Skeleton from `@/components/ui/skeleton`
- DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger from `@/components/ui/dropdown-menu`
- Icon imports from `lucide-react`: Info, MoreHorizontal, CircleCheck, CircleAlert, Link2 (or similar)

**12 new section functions** (each follows existing pattern — function returning `<section>` with `<SectionHeading>`):

1. **BadgeSection**: Three groups — status variants (default/secondary/destructive for Active/Needs Review/Archived), category tags (outline variant for Housing/Employment/Legal Aid), link health indicators (custom inline styles for green/yellow/red backgrounds).

2. **LabelSection**: Label paired with existing Input component (e.g., "Resource Name"), Label paired with Checkbox (e.g., "Show archived resources").

3. **TextareaSection**: Default textarea with placeholder "Describe the resource and services offered...", disabled textarea with sample text pre-filled.

4. **CheckboxSection**: Standalone checkbox with label. Grouped set of 3–4 checkboxes: Housing, Employment, Legal Aid, Mental Health (simulating category filter).

5. **SelectSection**: Two selects — Location filter (Seattle, Bellevue, Kent, Federal Way, Tacoma) and Status filter (Active, Needs Review, Archived, All).

6. **TableSection**: 4–5 rows × 4 columns (Resource Name, Category, Status, Last Verified). Sample data: Pioneer Human Services / Employment / Active / 2026-01-15, DESC / Housing / Needs Review / 2025-11-02, etc.

7. **DialogSection**: Button trigger "Delete Resource" → modal with title "Confirm Deletion", description "Are you sure you want to archive Pioneer Human Services?", Cancel and Archive buttons.

8. **TabsSection**: 3 tabs — "Details" (resource description text), "Referrals" (short list of referral entries), "History" (status change log entries).

9. **TooltipSection**: TooltipProvider wrapping an info icon with tooltip text "Green = verified within 7 days. Yellow = last checked 8-30 days ago. Red = broken or unreachable."

10. **ToastSection**: Two buttons — "Approve Resource" (triggers `toast.success("Resource approved and published")`) and "Reject Resource" (triggers `toast.error("Resource rejected and removed from inbox")`).

11. **SkeletonSection**: Card-shaped skeleton (rectangle + lines) and 3 table-row skeletons (varying widths for realistic loading appearance).

12. **DropdownMenuSection**: Button trigger "Actions" → menu with items: Edit Resource, Copy Link, Archive, separator, Delete (with destructive styling).

**Update `PreviewPage` render**: Add all 12 new section components inside the existing `<div className="flex flex-col gap-12">` after the 4 existing sections.

### 1.4 Optional Yass Glow Extensions

If Select and Tabs triggers look too flat under Yass theme, add to `globals.css` inside the existing `@layer base` block:

```css
[data-theme="yass"] [data-slot="select-trigger"]:hover {
  box-shadow: 0 0 12px 2px rgba(235, 150, 185, 0.35);
}

[data-theme="yass"] [data-slot="tabs-trigger"][data-state="active"] {
  box-shadow: 0 0 8px 1px rgba(235, 150, 185, 0.25);
}
```

These are additive and don't affect other themes. Only add if visual inspection confirms they enhance the Yass theme.

### 1.5 Function Size Compliance (Constitution V)

Each section function should be 15–35 lines. If any section exceeds 70 lines (most likely TableSection or DialogSection due to verbose JSX), extract the hardcoded sample data into a constant array at the top of the file to keep the render function lean.

---

## Verification Steps

1. **Post-install check**: Confirm 12 new `.jsx` files in `app/src/components/ui/` — no `.tsx` files created
2. **Dev server**: `cd app && npm run dev` — page loads without errors at `localhost:3000/preview`
3. **Dark Glass Teal** (default): Scroll through all 16 sections, verify colors and borders match teal palette
4. **Warm Parchment**: Toggle theme, verify all sections adapt — especially Badge colors remain distinguishable on light background
5. **Yass Girl**: Toggle theme, verify glow on Button triggers (Dialog, Dropdown, Toast), check sheen animation doesn't obstruct content
6. **Interactive checks**:
   - Dialog: click trigger → modal opens → click Cancel → modal closes
   - Select: click → options appear → select one → value updates
   - Tabs: click each tab → content switches
   - Checkbox: click → toggles checked state
   - Tooltip: hover info icon → tooltip appears → mouse away → tooltip disappears
   - Toast: click Approve → success toast → click Reject → error toast
   - Dropdown: click Actions → menu appears → click outside → menu closes
7. **Skeleton animation**: Verify pulse/shimmer animation is visible
8. **Console check**: No React warnings or errors in browser console

## Complexity Tracking

No violations. All gates pass without justification needed.
