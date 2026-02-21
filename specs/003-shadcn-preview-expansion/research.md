# Research: shadcn/ui Preview Component Expansion

**Branch**: `003-shadcn-preview-expansion` | **Date**: 2026-02-20

## R1: shadcn CLI Batch Install

**Decision**: Single batch `npx shadcn@latest add` command for all 12 components.
**Rationale**: The shadcn CLI resolves internal dependencies (e.g., Dialog depends on Radix Dialog primitive, which is bundled in the unified `radix-ui` package already installed). No component in the set requires another to be installed first. The `sonner` component is special — it installs both the `sonner` npm package and generates a `sonner.jsx` Toaster wrapper.
**Alternatives considered**:
- Sequential installs per-component: Unnecessary overhead, no dependency ordering needed.
- Manual file creation: Loses shadcn's built-in Tailwind v4 + CSS variable integration.

## R2: Sonner Toaster Provider Placement

**Decision**: Mount `<Toaster />` inside `PreviewShell.js` (within the `data-theme` div).
**Rationale**: Scopes toast rendering to the preview page context. Toasts inherit the active palette's CSS variables because they're inside the `data-theme` wrapper. Placing in `layout.js` would prematurely commit to global toast styling before production decisions are made.
**Alternatives considered**:
- `layout.js` (global): Premature — affects entire app, and production toast placement is a Phase 2+ decision.
- Separate toast provider component: Over-engineered for a dev preview.

## R3: Client Component Strategy

**Decision**: Add `"use client"` to `page.js` directly.
**Rationale**: The Toast demo requires `toast()` calls from `onClick` handlers, which only work in client components. Since this is a dev-only preview page with zero data fetching or server-side logic, making the entire page a client component is the simplest approach. Other interactive components (Dialog, Select, Tabs, DropdownMenu, Checkbox, Tooltip) are Radix-based and manage their own state internally — they'd work from a server component, but having a unified client page avoids file splitting complexity.
**Alternatives considered**:
- Extract only `ToastSection` as a separate client component file: More architecturally pure but adds a file for a dev page.
- Keep page as server component, use a client wrapper: Unnecessary indirection.

## R4: Yass Hover Glow Coverage Analysis

**Decision**: Existing `[data-slot="button"]` CSS rule automatically covers Dialog, Dropdown, and Toast trigger buttons. Optionally add rules for Select trigger and Tabs trigger after visual inspection.
**Rationale**: All trigger buttons specified in the spec (Dialog, Dropdown, Toast) use the `<Button>` component, which renders with `data-slot="button"`. The existing Yass CSS `[data-theme="yass"] [data-slot="button"]:hover { box-shadow: 0 0 12px 2px rgba(235, 150, 185, 0.35) }` applies automatically. Select and Tabs triggers have their own `data-slot` values and would need new CSS rules — but these are optional cosmetic enhancements.
**Alternatives considered**:
- Universal `[data-theme="yass"] *:hover` glow: Too broad, would affect non-interactive elements.
- No additional glow rules: Acceptable — spec only requires glow on Dialog/Dropdown/Toast triggers.

## R5: Badge Health Indicator Colors

**Decision**: Use inline styles with hardcoded semantic colors for health indicators (green/yellow/red). Use shadcn Badge variants (default, secondary, destructive, outline) for status and category badges.
**Rationale**: Health indicator colors (green = ok, yellow = warning, red = broken) are semantic and should remain consistent across all palettes — a red "broken link" badge should always look red regardless of theme. Custom inline styles (`backgroundColor`, `color`) override palette variables for these specific badges. Status badges (Active, Needs Review, Archived) map naturally to shadcn's built-in variants (default, secondary, destructive). Category tags use the outline variant.
**Alternatives considered**:
- CSS custom properties for health colors: Over-engineered for 3 static badges on a preview page.
- shadcn variant customization: Would require modifying the Badge component source, which complicates future shadcn updates.
