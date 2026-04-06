# Quickstart: Theme-Aware Logo & Favicon

**Feature**: 006-theme-logo | **Date**: 2026-02-21

## Prerequisites

- Node.js and npm installed
- Project dependencies installed (`cd app && npm install`)
- Dev server running (`npm run dev`)

## Implementation Order

### Step 1: Prepare Image Assets (Antigravity)

Use Antigravity's image generation to process the source logos at the repo root:

**Full logos** (beaker + text):
- Input: `dark-logo.png`, `light-logo.png`, `yass-logo.png` (~7.5MB each)
- Output: `app/public/images/logo-dark.png`, `logo-light.png`, `logo-yass.png`
- Requirements: Consistent dimensions (recommend ~240x80px or similar landscape), transparent background preserved, <100KB each

**Icon-only crops** (stretch — beaker only, no text):
- Input: Same source PNGs
- Output: `app/public/images/icon-dark.png`, `icon-light.png`, `icon-yass.png`
- Requirements: Square crop of just the beaker portion, ~48x48px or similar, transparent background, <50KB each

**Favicon**:
- Input: `yass-logo.png` (beaker portion only)
- Output: `app/src/app/favicon.ico` (multi-size: 16x16 + 32x32) and `app/src/app/icon.png` (32x32)
- Requirements: Recognizable at tiny size, transparent or solid background that works on all browser chrome

### Step 2: Create Logo Component

Create `app/src/components/logo.jsx`:
- Read theme from `data-theme` attribute on `<html>` via `useEffect` + `MutationObserver`
- Map theme to image path: `{ dark: "/images/logo-dark.png", light: "/images/logo-light.png", yass: "/images/logo-yass.png" }`
- Render as `<Link href="/"><img ... /></Link>`
- Add `onError` handler → show "Re-Agents" text fallback
- (Stretch) Accept `collapsed` prop → switch to icon-only images when true

### Step 3: Integrate into Sidebar

Modify `app/src/components/app-sidebar.jsx`:
- Import `SidebarHeader` from sidebar UI components
- Import `Logo` component
- Add `<SidebarHeader>` before `<SidebarContent>` containing the Logo
- (Stretch) Pass `state === "collapsed"` to Logo's `collapsed` prop

### Step 4: Verify Favicon

Next.js App Router auto-serves `favicon.ico` and `icon.png` from the app directory. No code changes needed in `layout.js`. Verify by:
1. Opening the app in a browser
2. Checking the tab icon
3. Bookmarking the page and checking the bookmark icon

## Verification Checklist

- [ ] Logo appears in sidebar header on all three themes
- [ ] Logo swaps instantly when theme is toggled (no flash/shift)
- [ ] Logo links to home page (`/`)
- [ ] All three logo variants render at the same size
- [ ] Favicon (yass beaker) appears in browser tab
- [ ] Text fallback shows if image path is broken
- [ ] (Stretch) Sidebar collapse shows beaker-only icon
- [ ] (Stretch) Collapse transition is smooth
