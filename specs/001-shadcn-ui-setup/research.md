# Research: shadcn/ui Component Library Setup

**Feature**: 001-shadcn-ui-setup | **Date**: 2026-02-17

## Research Questions & Findings

### 1. shadcn/ui Init with Tailwind v4

**Decision**: Use `npx shadcn@latest init` which auto-detects Tailwind v4 from `@import "tailwindcss"` in `globals.css` and generates CSS-first configuration (no `tailwind.config.js`).

**Rationale**: Tailwind v4 is CSS-first — configuration lives in `globals.css` via `@theme inline` blocks instead of a JavaScript config file. shadcn/ui's CLI detects this automatically when `"tailwind.config": ""` is set in `components.json`.

**Key details**:
- Init rewrites `globals.css` with `@theme inline` block mapping semantic CSS vars to Tailwind utilities
- Uses OKLCH color values (not HSL like v3)
- Adds `@import "tw-animate-css"` (replaces deprecated `tailwindcss-animate`)
- Adds `@custom-variant dark (&:is(.dark *))` for class-based dark mode
- No `tailwind.config.js` is created or needed

**Alternatives considered**: Manual setup without CLI — rejected because the CLI handles Tailwind v4 detection, dependency installation, and correct CSS generation automatically.

### 2. JavaScript Mode (`"tsx": false`)

**Decision**: Set `"tsx": false` in `components.json` to generate `.jsx` files.

**Rationale**: Constitution Principle I mandates pure JavaScript. shadcn/ui officially supports JS mode and generates correct `.jsx` files with no type annotations. A historical bug (issue #2138) was fixed in February 2024.

**Key details**:
- CLI generates `.jsx` files and `lib/utils.js` (not `.ts`)
- `jsconfig.json` path aliases work correctly (no `tsconfig.json` needed)
- RSC `"use client"` directives are added automatically where Radix hooks require them
- No TypeScript tooling is needed

**Alternatives considered**: None — TypeScript is prohibited by the constitution.

### 3. Unified Radix UI Package

**Decision**: Use the unified `radix-ui` package (new-york style) instead of individual `@radix-ui/react-*` packages.

**Rationale**: The new-york style in current shadcn/ui uses a single `radix-ui` package. Component imports use `import { Slot } from "radix-ui"` instead of `import * as SlotPrimitive from "@radix-ui/react-slot"`.

**Alternatives considered**: Default style with individual `@radix-ui/react-*` packages — rejected because new-york is the project convention and the unified package simplifies dependency management.

### 4. React 19 Compatibility

**Decision**: Use `--legacy-peer-deps` if npm throws `ERESOLVE` errors during installation.

**Rationale**: Some shadcn/ui dependencies haven't updated their peer dependency declarations to explicitly list React 19. The flag resolves this without functional issues — React 19 is fully supported.

**Key details**:
- Next.js 16.1.6 + React 19.2.3 are confirmed compatible with latest shadcn/ui
- `tw-animate-css` replaces `tailwindcss-animate` for Tailwind v4 compatibility
- `"rsc": true` works correctly with `"tsx": false`

**Alternatives considered**: Switching to pnpm/yarn/bun (handle peer deps silently) — rejected to avoid changing the project's package manager mid-feature.

### 5. Font Integration

**Decision**: Preserve the existing Geist font setup in `layout.js` and ensure `globals.css` includes font variable references in `@theme inline`.

**Rationale**: The existing `layout.js` sets `--font-geist-sans` and `--font-geist-mono` CSS variables. shadcn/ui's generated `globals.css` includes `--font-sans: var(--font-geist-sans)` and `--font-mono: var(--font-geist-mono)` in the `@theme inline` block, making them available as Tailwind `font-sans` / `font-mono` utilities.

**Alternatives considered**: None — the font setup is already correct and shadcn/ui integrates with it naturally.
