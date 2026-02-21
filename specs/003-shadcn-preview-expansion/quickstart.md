# Quickstart: shadcn/ui Preview Component Expansion

**Branch**: `003-shadcn-preview-expansion` | **Date**: 2026-02-20

## Prerequisites

- Node.js installed, `npm` available
- Repository cloned, on branch `003-shadcn-preview-expansion`
- Existing dependencies installed (`cd app && npm install`)

## Step 1: Install Components

```bash
cd app
npx shadcn@latest add badge select checkbox dialog table textarea label tabs tooltip sonner skeleton dropdown-menu
```

This generates 12 `.jsx` files in `app/src/components/ui/` and installs `sonner` as a dependency.

## Step 2: Verify Installation

```bash
ls app/src/components/ui/*.jsx
```

Expected: 15 files total (3 existing + 12 new). No `.tsx` files should exist.

## Step 3: Run Dev Server

```bash
cd app && npm run dev
```

Open `http://localhost:3000/preview` in browser.

## Step 4: Theme Verification

1. Default loads as Dark Glass Teal
2. Click theme toggle (top-right) → Warm Parchment
3. Click again → Yass, Girl
4. All 16 sections should adapt colors on each toggle

## Step 5: Interactive Checks

- **Dialog**: Click "Delete Resource" → modal opens → Cancel closes it
- **Select**: Click dropdown → select a location → value updates
- **Tabs**: Click "Details" / "Referrals" / "History" → content switches
- **Checkbox**: Click checkboxes → checked state toggles
- **Tooltip**: Hover info icon → tooltip text appears
- **Toast**: Click "Approve Resource" → success toast; Click "Reject Resource" → error toast
- **Dropdown Menu**: Click "Actions" → menu appears → click outside → closes

## Files Modified

| File | Change |
|------|--------|
| `app/src/components/ui/*.jsx` | 12 new component files (shadcn CLI) |
| `app/src/app/preview/page.js` | 12 new section components, "use client" directive, new imports |
| `app/src/app/preview/PreviewShell.js` | Add `<Toaster />` from sonner |
| `app/src/app/globals.css` | Optional: Yass glow rules for Select/Tabs triggers |

## No Data Layer

This feature is purely UI — no database, API, or data fetching changes.
