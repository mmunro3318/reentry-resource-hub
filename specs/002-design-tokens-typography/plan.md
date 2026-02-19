# Implementation Plan: Dark Glass Teal Design Tokens & Typography

**Branch**: `002-design-tokens-typography` | **Date**: 2026-02-19 | **Spec**: `specs/002-design-tokens-typography/spec.md`
**Input**: Feature specification from `/specs/002-design-tokens-typography/spec.md`

## Summary

Replace the default shadcn/ui zinc palette with the Dark Glass Teal color system and switch from Geist to Inter as the app's body font. All tokens are defined as CSS custom properties in `globals.css`, mapped to shadcn's expected variables so every existing and future component inherits the new aesthetic automatically. A component sampler page at `/preview` provides visual verification.

## Technical Context

**Language/Version**: JavaScript ES6+ / Node.js / Next.js 16.1.6
**Primary Dependencies**: Tailwind CSS v4 (CSS-only config via `@theme inline`), shadcn/ui (new-york style, `tsx: false`), `next/font/google` (built into Next.js)
**Storage**: N/A — no database changes
**Testing**: Manual visual verification via `/preview` sampler page + DevTools CSS variable inspection
**Target Platform**: Web (Vercel deployment)
**Project Type**: Web application (Next.js App Router)
**Performance Goals**: N/A — static CSS changes only
**Constraints**: Dark-only theme (no light mode toggle); must not break existing prototype at `/preview/fonts`
**Scale/Scope**: 3 files modified, 1 file created

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Pure JavaScript | PASS | All files are `.js`/`.jsx`, no TypeScript |
| II. SQLite Direct | N/A | No database changes in this feature |
| III. Single Deployment | PASS | All changes are in the Next.js app |
| IV. n8n Automation | N/A | No automation changes |
| V. Lean Code | PASS | Sampler page will be a straightforward component under 70 lines per function; CSS tokens are declarative |
| VI. Safe Data | N/A | No data operations |

**Gate result**: PASS — no violations.

## Project Structure

### Documentation (this feature)

```text
specs/002-design-tokens-typography/
├── plan.md              # This file
├── research.md          # Phase 0 output (minimal — well-understood domain)
├── quickstart.md        # Phase 1 output
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

**Note**: `data-model.md` and `contracts/` are omitted — this feature has no data model or API changes.

### Source Code (repository root)

```text
app/src/
├── app/
│   ├── globals.css              # MODIFY: Replace zinc tokens with Dark Glass Teal
│   ├── layout.js                # MODIFY: Swap Geist → Inter font
│   └── preview/
│       ├── page.js              # CREATE: Component sampler page
│       └── fonts/
│           └── page.js          # PRESERVE: Existing prototype (no changes)
├── components/
│   └── ui/
│       ├── button.jsx           # NO CHANGE (inherits new tokens automatically)
│       ├── card.jsx             # NO CHANGE
│       └── input.jsx            # NO CHANGE
└── lib/
    └── utils.js                 # NO CHANGE
```

**Structure Decision**: All changes fit within the existing Next.js App Router structure. No new directories needed beyond the sampler page file.

## Complexity Tracking

No constitution violations — this section is empty.

---

## Phase 0: Research

### R-001: Tailwind v4 CSS Variable Token Strategy

**Decision**: Define all custom tokens as standard CSS custom properties in `:root` inside `globals.css`. Map shadcn's expected variables (e.g., `--background`, `--primary`) directly to the palette values. Tailwind v4's `@theme inline` block already references these variables — no config file changes needed.

**Rationale**: Tailwind v4 has moved to CSS-native configuration. The existing `globals.css` already uses `@theme inline` to map `--color-background: var(--background)` etc. Replacing `:root` values is all that's needed to propagate the new palette through all Tailwind utilities and shadcn components.

**Alternatives considered**: Creating a separate `tokens.css` file imported into globals.css — rejected because it adds a file with no benefit; the tokens belong where shadcn's defaults currently live.

### R-002: Hex vs OKLCH Color Format

**Decision**: Use hex values for all custom palette tokens (e.g., `--bg-0: #131A1D`), and convert to OKLCH only for the shadcn variable mappings where the existing file uses OKLCH format.

**Rationale**: The spec's source-of-truth values (from the prototype's `dark` object) are all in hex/rgba. The shadcn variables currently use OKLCH, but since we're replacing all values anyway, we can use hex directly in the shadcn variables too — Tailwind v4 supports any valid CSS color format in `@theme inline`. Using hex keeps the tokens readable and directly verifiable against the spec without conversion errors.

**Update**: Actually, since Tailwind v4's `@theme inline` references `var(--background)` etc. and just passes through the value, the format in `:root` is what matters. Hex/rgba is fine everywhere — simpler and directly matches the spec's source values.

### R-003: Inter Font Loading via next/font/google

**Decision**: Import `Inter` from `next/font/google` in `layout.js`, assign CSS variable `--font-inter`, and update the `@theme inline` mapping to `--font-sans: var(--font-inter)`.

**Rationale**: The prototype already loads Inter in the fonts preview page (confirming it works with `next/font/google`). Moving it to `layout.js` makes it the global default. Geist Sans and Geist Mono imports are removed entirely.

**Alternatives considered**: Loading Inter via `<link>` tag to Google Fonts CDN — rejected because `next/font/google` provides automatic self-hosting, font-display optimization, and zero layout shift.

### R-004: Type Scale Implementation

**Decision**: Define type scale as Tailwind utility classes using the `@theme inline` block or as standalone CSS classes in `globals.css`. Four levels: page-title, section-title, body (default), label.

**Rationale**: The spec defines four levels with specific size/weight ranges. These can be implemented as CSS custom properties for sizes and a set of utility classes, or simply documented with the base `text-*` Tailwind utilities. Since shadcn components use their own size classes, the type scale primarily affects page-level layout text.

**Approach**: Define as CSS utility classes in a `@layer` block within `globals.css`:
- `.text-page-title`: 28px (midpoint), weight 600
- `.text-section-title`: 15px (midpoint), weight 500
- `.text-body`: 13px (midpoint), weight 400 (this is the default body size)
- `.text-label`: 11px, weight 500, slight letter-spacing

### R-005: Atmospheric Background and Vignette

**Decision**: The sampler page implements the atmospheric background as a local page-level style using Tailwind gradient utilities and a pseudo-element vignette overlay. This is NOT a global layout feature (explicitly out of scope per spec).

**Rationale**: The spec says the atmospheric background is only for the sampler page. The prototype uses inline styles for the gradient (`bg0 → bg1`) and a radial-gradient vignette. The sampler page will replicate this using Tailwind's `bg-gradient-to-b` with the new token values plus a CSS vignette overlay.

---

## Phase 1: Design

### Token Mapping

#### Custom Palette Tokens (`:root`)

These are the project's semantic tokens, sourced from the prototype's `dark` object:

```css
/* Neutrals */
--bg-0: #131A1D;
--bg-1: #1B2326;
--bg-2: #202A2E;
--bg-3: #243036;

/* Text */
--text-strong: #C3C7CA;
--text-default: #AAB2B6;
--text-muted: #7F8A90;
--text-faint: #5E6A71;

/* Accents */
--accent-0: #A5BCC0;
--accent-1: #6A9CA5;
--accent-2: #65939C;
--accent-3: #94AAAD;

/* Borders */
--border-subtle: rgba(255,255,255,0.06);
--border-default: rgba(255,255,255,0.10);
--divider: rgba(255,255,255,0.05);

/* States */
--focus-ring: rgba(106,156,165,0.45);
--hover-tint: rgba(165,188,192,0.06);
--active-surface: rgba(106,156,165,0.18);
```

#### shadcn Variable Mapping (`:root`)

```css
--background: #131A1D;          /* bg-0 */
--foreground: #AAB2B6;          /* text-default */
--card: #1B2326;                /* bg-1 */
--card-foreground: #AAB2B6;     /* text-default */
--popover: #202A2E;             /* bg-2 */
--popover-foreground: #AAB2B6;  /* text-default */
--primary: #6A9CA5;             /* accent-1 */
--primary-foreground: #131A1D;  /* bg-0 */
--secondary: #202A2E;           /* bg-2 */
--secondary-foreground: #AAB2B6;/* text-default */
--muted: #202A2E;               /* bg-2 */
--muted-foreground: #7F8A90;    /* text-muted */
--accent: rgba(106,156,165,0.18); /* active-surface */
--accent-foreground: #C3C7CA;   /* text-strong */
--destructive: #A55A5A;         /* muted red per spec */
--border: rgba(255,255,255,0.06); /* border-subtle */
--input: rgba(255,255,255,0.08);  /* input border from prototype */
--ring: rgba(106,156,165,0.45);   /* focus-ring */
```

#### Additional shadcn Variables

```css
--radius: 0.625rem;             /* keep existing */
--sidebar: #1B2326;             /* bg-1 */
--sidebar-foreground: #AAB2B6;
--sidebar-primary: #6A9CA5;
--sidebar-primary-foreground: #131A1D;
--sidebar-accent: rgba(106,156,165,0.18);
--sidebar-accent-foreground: #C3C7CA;
--sidebar-border: rgba(255,255,255,0.06);
--sidebar-ring: rgba(106,156,165,0.45);
--chart-1 through --chart-5: teal-palette-derived values
```

### File Changes

#### 1. `app/src/app/globals.css`

- **Remove**: Entire `:root` block (zinc light theme values)
- **Remove**: Entire `.dark` block (no longer needed — dark-only theme)
- **Add**: New `:root` block with all custom palette tokens + shadcn variable mappings
- **Update**: `@theme inline` block — change `--font-sans` from `var(--font-geist-sans)` to `var(--font-inter)`, remove `--font-geist-mono` reference (or keep as `--font-mono` if Inter Mono is wanted — spec doesn't mention mono, so keep Geist Mono or drop)
- **Add**: Type scale utility classes in `@layer base` or `@layer utilities`
- **Keep**: `@import` lines, `@custom-variant dark`, `@layer base` border/body rules, `@theme inline` color mappings (update values only)

#### 2. `app/src/app/layout.js`

- **Remove**: `Geist` and `Geist_Mono` imports
- **Add**: `Inter` import from `next/font/google`
- **Update**: Font instantiation to `Inter({ subsets: ["latin"], variable: "--font-inter" })`
- **Update**: `<body>` className to use `inter.variable` (drop `geistMono.variable` unless mono font retained)

#### 3. `app/src/app/preview/page.js` (NEW)

- Import `Button` from `@/components/ui/button`
- Import `Card`, `CardHeader`, `CardTitle`, `CardContent` from `@/components/ui/card`
- Import `Input` from `@/components/ui/input`
- Render atmospheric background (gradient bg-0 → bg-1 + vignette overlay)
- Section: **Typography** — show all four type scale levels
- Section: **Buttons** — all variants (default, secondary, ghost, outline, destructive) and a few sizes
- Section: **Cards** — sample card with title, description, content
- Section: **Inputs** — default, with placeholder, disabled state
- Structured as sections so future specs can add component sections easily

#### 4. `app/src/app/preview/fonts/page.js`

- **No changes** — preserved for comparison.

### Quickstart

Will be generated as `specs/002-design-tokens-typography/quickstart.md` with:
1. Branch checkout instructions
2. `npm run dev` → visit `/preview` to verify tokens
3. DevTools verification steps for CSS variables
4. Side-by-side comparison: `/preview` vs `/preview/fonts`

---

## Post-Design Constitution Re-Check

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Pure JavaScript | PASS | All files `.js`/`.jsx`, no TS |
| II. SQLite Direct | N/A | No DB changes |
| III. Single Deployment | PASS | All in Next.js app |
| IV. n8n Automation | N/A | No automation |
| V. Lean Code | PASS | Sampler page structured as small sections; CSS is declarative |
| VI. Safe Data | N/A | No data operations |

**Gate result**: PASS — no violations. Ready for task generation.
