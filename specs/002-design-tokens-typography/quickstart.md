# Quickstart: Dark Glass Teal Design Tokens & Typography

## Setup

```bash
git checkout 002-design-tokens-typography
cd app
npm install
npm run dev
```

## Verify

### 1. Visual Check
- Open `http://localhost:3000/preview` — component sampler with Dark Glass Teal palette
- Open `http://localhost:3000/preview/fonts` — original prototype (should be unchanged)
- Compare both: same background tones, same text colors, same accent teal

### 2. CSS Token Check (DevTools)
- Open DevTools → Elements → select `:root` (html element)
- Confirm custom tokens exist: `--bg-0`, `--bg-1`, `--text-strong`, `--accent-1`, etc.
- Confirm shadcn mappings: `--background: #131A1D`, `--primary: #6A9CA5`, etc.

### 3. Font Check
- Inspect any text element → Computed → `font-family`
- Should show `Inter` (not Geist, not system default)

### 4. No White Text Check
- Search in DevTools for any element with `color: rgb(255, 255, 255)` — should find none

## Files Changed

| File | Change |
|------|--------|
| `src/app/globals.css` | Replaced zinc palette with Dark Glass Teal tokens + shadcn mapping |
| `src/app/layout.js` | Swapped Geist → Inter font |
| `src/app/preview/page.js` | New component sampler page |
| `src/app/preview/fonts/page.js` | No changes (preserved) |
