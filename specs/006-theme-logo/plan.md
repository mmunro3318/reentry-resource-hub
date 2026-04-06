# Implementation Plan: Theme-Aware Logo & Favicon

**Branch**: `006-theme-logo` | **Date**: 2026-02-21 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/006-theme-logo/spec.md`

## Summary

Add a theme-aware logo component to the existing sidebar that displays the correct "Re-Agents" logo variant (dark/light/yass) based on the active theme. The logo links to the home page. A favicon derived from the yass beaker icon is added to the browser tab. Stretch: the logo collapses to a beaker-only icon when the sidebar collapses.

**Image processing note**: The implementer (Antigravity) has built-in image generation capabilities for resizing, cropping, and generating derivative images. All image asset preparation (optimization, beaker-only crops, favicon generation) should be delegated to Antigravity's image tools rather than scripted manually.

## Technical Context

**Language/Version**: JavaScript ES6+ modules, Node.js, Next.js 16.1.6, React 19.2.3
**Primary Dependencies**: Next.js App Router, Tailwind CSS v4, shadcn/ui (sidebar components), Lucide React
**Storage**: N/A (static image assets only)
**Testing**: Manual visual testing via Playwright CLI / browser inspection
**Target Platform**: Web (modern browsers: Chrome, Firefox, Edge, Safari)
**Project Type**: Web application (Next.js single deployment)
**Performance Goals**: Logo swap on theme change with zero layout shift; images optimized to <100KB each
**Constraints**: PNG format (source assets); transparent backgrounds required; sidebar collapse behavior must be smooth
**Scale/Scope**: 3 logo variants + 3 icon-only variants (stretch) + 1 favicon; 2 files modified, 1 new component, static assets added

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Pure JavaScript | PASS | Logo component will be `.jsx` (JS mode), no TypeScript |
| II. SQLite Direct | N/A | No database interaction in this feature |
| III. Single Deployment | PASS | Component lives in Next.js app; static assets in `app/public/` |
| IV. n8n Automation | N/A | No AI or automation workflows involved |
| V. Lean Code | PASS | Logo component is a small, focused UI component (<70 lines) |
| VI. Safe Data | N/A | No data persistence involved |

All gates pass. No violations to track.

## Project Structure

### Documentation (this feature)

```text
specs/006-theme-logo/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output (minimal — no DB entities)
├── quickstart.md        # Phase 1 output
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
app/
├── public/
│   └── images/
│       ├── logo-dark.png           # Optimized dark theme logo (full: beaker + text)
│       ├── logo-light.png          # Optimized light theme logo (full: beaker + text)
│       ├── logo-yass.png           # Optimized yass theme logo (full: beaker + text)
│       ├── icon-dark.png           # (Stretch) Beaker-only crop for dark theme
│       ├── icon-light.png          # (Stretch) Beaker-only crop for light theme
│       └── icon-yass.png           # (Stretch) Beaker-only crop for yass theme
├── src/
│   ├── app/
│   │   ├── layout.js              # UNCHANGED: favicon served via file-based convention (no code changes)
│   │   ├── favicon.ico             # NEW: Generated favicon (from yass beaker) — auto-served by Next.js
│   │   └── icon.png               # NEW: PNG favicon alternative (from yass beaker) — auto-served by Next.js
│   └── components/
│       ├── app-sidebar.jsx         # MODIFIED: Import and render Logo in SidebarHeader
│       └── logo.jsx                # NEW: Theme-aware logo component
```

**Structure Decision**: This is a frontend-only feature within the existing Next.js app. New files are limited to the logo component and optimized image assets. The sidebar and layout are modified minimally.

## Complexity Tracking

No constitution violations. Table not needed.
