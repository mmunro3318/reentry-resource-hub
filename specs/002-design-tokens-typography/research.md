# Research: Dark Glass Teal Design Tokens & Typography

**Feature**: 002-design-tokens-typography
**Date**: 2026-02-19

## R-001: Tailwind v4 CSS Variable Token Strategy

**Decision**: Define all custom tokens as CSS custom properties in `:root` inside `globals.css`. The existing `@theme inline` block already maps Tailwind utilities to these variables — replacing values in `:root` is sufficient.

**Rationale**: Tailwind v4 uses CSS-native configuration. No `tailwind.config.js` exists or is needed. The `@theme inline` block in `globals.css` maps `--color-background: var(--background)` etc., so changing `:root` values cascades through all utilities and shadcn components automatically.

**Alternatives**: Separate `tokens.css` file — rejected (adds indirection with no benefit).

## R-002: Color Format — Hex/RGBA

**Decision**: Use hex for solid colors and rgba for translucent values directly in `:root`. No OKLCH conversion needed.

**Rationale**: The spec's source-of-truth values (prototype `dark` object) are hex/rgba. Tailwind v4 passes `var()` references through unchanged, so the format in `:root` is the final output. Hex is more readable and directly verifiable against spec.

**Alternatives**: Convert to OKLCH to match shadcn defaults — rejected (adds conversion error risk, no visual benefit).

## R-003: Inter Font via next/font/google

**Decision**: Import `Inter` in `layout.js` via `next/font/google`, assign `--font-inter` CSS variable, update `@theme inline` to `--font-sans: var(--font-inter)`.

**Rationale**: The prototype already loads Inter successfully in `preview/fonts/page.js`. Moving to `layout.js` makes it the global default. `next/font/google` provides self-hosting, font-display optimization, and zero CLS.

**Alternatives**: Google Fonts CDN `<link>` — rejected (loses next/font benefits).

## R-004: Type Scale Approach

**Decision**: Define four semantic type scale utility classes in `globals.css` using `@layer utilities`.

| Level | Size | Weight | Letter-spacing |
|-------|------|--------|---------------|
| `.text-page-title` | 28px / 1.75rem | 600 | normal |
| `.text-section-title` | 15px / 0.9375rem | 500 | normal |
| `.text-body` | 13px / 0.8125rem | 400 | normal |
| `.text-label` | 11px / 0.6875rem | 500 | 0.025em |

**Rationale**: CSS utility classes work alongside Tailwind's built-in `text-*` utilities without conflict. Midpoint values chosen from spec ranges (e.g., 24-32px → 28px). Applied via class names rather than Tailwind config extensions to keep things simple.

## R-005: Atmospheric Background (Sampler Page Only)

**Decision**: The `/preview` page uses a full-viewport gradient (`bg-0 → bg-1`) with a radial-gradient vignette pseudo-element. This is page-local, not a global layout feature.

**Rationale**: Spec explicitly marks the atmospheric background as sampler-page-only (global layout is a future spec). The prototype uses inline styles for the same effect. The sampler will use Tailwind gradient classes + a styled `::before` or wrapper div for the vignette.

## R-006: Mono Font Decision

**Decision**: Keep Geist Mono as `--font-mono` for code-related UI if needed. Only the sans-serif body font changes (Geist Sans → Inter).

**Rationale**: The spec only requires Inter as the body font. A mono font may be useful later for data display. Keeping Geist Mono is low-cost and avoids removing something that might be needed.

**Update**: Actually, to keep `layout.js` clean and avoid loading an unused font, we'll remove Geist Mono as well. It can be re-added when actually needed.
