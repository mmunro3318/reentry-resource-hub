# Feature Specification: Dark Glass Teal Design Tokens & Typography

**Feature Branch**: `002-design-tokens-typography`
**Created**: 2026-02-19
**Status**: Draft
**Input**: Replace default shadcn/ui theme with Dark Glass Teal palette and Inter font; create component sampler page

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Design Token Foundation (Priority: P1)

As a developer, I want all Dark Glass Teal color values defined as CSS variables so that every component and page automatically renders in the correct aesthetic without hardcoded color values scattered across files.

**Why this priority**: This is the foundation — every subsequent UI feature depends on having the correct tokens in place. Without this, all component styling requires ad-hoc inline values (as the prototype currently uses).

**Independent Test**: Can be verified by inspecting `:root` CSS variables in browser DevTools and confirming all expected tokens exist with correct values matching the prototype's `dark` object.

**Acceptance Scenarios**:

1. **Given** the app is running, **When** I inspect `:root` in DevTools, **Then** I see all Dark Glass Teal tokens (--bg-0 through --bg-3, --text-strong/--text/--text-muted/--text-faint, --accent-0 through --accent-3, border tokens, state tokens) with values matching the prototype
2. **Given** the default shadcn variables exist, **When** I inspect --background, --foreground, --primary, --border, --ring, --muted, --accent, --destructive, **Then** they map to the Dark Glass Teal palette values
3. **Given** a component uses `bg-background` or `text-foreground` Tailwind classes, **When** rendered, **Then** it displays the dark charcoal background and muted gray text (not the old zinc defaults)

---

### User Story 2 - Typography Setup (Priority: P1)

As a developer, I want Inter loaded as the default body font with a defined type scale so that all text across the app renders with the correct typeface, sizes, and weights.

**Why this priority**: Typography is equally foundational — the font choice and type scale define the entire reading experience and must be in place before any real UI is built.

**Independent Test**: Can be verified by loading any page and confirming Inter is the rendered font (via DevTools computed styles) and that heading/body/label text sizes match the design spec.

**Acceptance Scenarios**:

1. **Given** the app is running, **When** I inspect the body element's computed font-family, **Then** it shows Inter (not Geist or system defaults)
2. **Given** the type scale is defined, **When** I apply page-title/section-title/body/label classes or utilities, **Then** they render at the correct sizes (page title: 24-32px/500-600 weight, section title: 14-16px/500, body: 12-14px/400, label: 11-12px/450-500)
3. **Given** the typography rules, **When** I look at any text on the page, **Then** no pure white (#FFFFFF) text is visible — all text uses the muted palette

---

### User Story 3 - Component Sampler Page (Priority: P2)

As a developer, I want a living component sampler page at `/preview` that displays every installed shadcn/ui component in all its variants so that I can visually verify the design system at a glance and catch regressions as the UI evolves.

**Why this priority**: The sampler provides the visual verification mechanism for the token system. It's essential for confirming the tokens produce the intended aesthetic, but the tokens themselves must exist first.

**Independent Test**: Can be verified by navigating to `/preview` and confirming all installed components are rendered with the Dark Glass Teal aesthetic on the atmospheric background.

**Acceptance Scenarios**:

1. **Given** the sampler page exists, **When** I navigate to `/preview`, **Then** I see all installed shadcn/ui components (Button, Card, Input) rendered with the new design tokens
2. **Given** the sampler renders Button, **When** I look at the button section, **Then** I see all variants (primary, secondary, ghost, outline, destructive) styled with the Dark Glass Teal palette
3. **Given** the sampler page background, **When** I view the page, **Then** the atmospheric dark gradient (bg-0 to bg-1) and vignette overlay are present, matching the prototype preview aesthetic
4. **Given** the original prototype exists, **When** I navigate to `/preview/fonts`, **Then** the original prototype page is still intact and functional for comparison

---

### Edge Cases

- What happens if Inter font fails to load from Google Fonts? The system should fall back to a sans-serif system font stack gracefully.
- What happens if a developer uses a raw hex value instead of a token? The system should still work but the design doc discourages this practice — tokens are the convention, not a hard constraint.
- What happens if the browser does not support OKLCH color syntax? Hex fallback values should be provided where needed, or the Tailwind compilation step should handle conversion.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The app MUST define all Dark Glass Teal palette values as CSS custom properties on `:root` — neutrals (bg-0 `#131A1D`, bg-1 `#1B2326`, bg-2 `#202A2E`, bg-3 `#243036`), text (text-strong `#C3C7CA`, text `#AAB2B6`, text-muted `#7F8A90`, text-faint `#5E6A71`), borders (border-subtle `rgba(255,255,255,0.06)`, border-default `rgba(255,255,255,0.10)`, divider `rgba(255,255,255,0.05)`), accents (accent-0 `#A5BCC0`, accent-1 `#6A9CA5`, accent-2 `#65939C`, accent-3 `#94AAAD`), and states (focus ring `rgba(106,156,165,0.45)`, hover tint `rgba(165,188,192,0.06)`, active surface `rgba(106,156,165,0.18)`)
- **FR-002**: The app MUST map shadcn's expected CSS variables to the custom palette: --background to bg-0, --foreground to text, --card to bg-1, --popover to bg-2, --primary to accent-1, --primary-foreground to bg-0, --border to border-subtle, --ring to focus ring, --muted to bg-2, --muted-foreground to text-muted, --accent to active surface, --accent-foreground to text-strong, --destructive to a muted red fitting the palette (e.g., `#A55A5A`)
- **FR-003**: The app MUST load Inter as the default body font via `next/font/google` and apply it as a CSS variable (--font-sans) so all text renders in Inter
- **FR-004**: The app MUST provide type scale definitions for four levels: page title (24-32px, weight 500-600), section title (14-16px, weight 500), body (12-14px, weight 400), and label (11-12px, weight 450-500, optionally tracked)
- **FR-005**: The app MUST NOT use pure white (#FFFFFF) for any body or heading text — all text must use the muted palette tokens
- **FR-006**: The app MUST serve a component sampler page at `/preview` displaying Button (all variants: primary, secondary, ghost, outline, destructive), Card, and Input components using actual shadcn/ui components styled via the new tokens
- **FR-007**: The sampler page MUST include the atmospheric background (bg-0 to bg-1 vertical gradient) and a vignette overlay matching the prototype preview aesthetic
- **FR-008**: The original prototype page at `/preview/fonts` MUST be preserved unchanged for side-by-side comparison
- **FR-009**: The sampler page MUST be designed as a living document — structured so that future specs can add new component sections as they are installed
- **FR-010**: All Tailwind utility classes referencing the custom tokens (e.g., `bg-background`, `text-foreground`, `border-border`) MUST compile and resolve to the new palette values
- **FR-011**: The app MUST start without errors via `npm run dev` after all changes

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 25+ design tokens are defined and accessible via CSS variables — verifiable by inspecting `:root` in DevTools
- **SC-002**: Every installed shadcn/ui component (Button, Card, Input) renders in the Dark Glass Teal aesthetic without any inline color overrides — verifiable on the sampler page
- **SC-003**: The sampler page at `/preview` visually matches the aesthetic of the prototype at `/preview/fonts` when viewed side-by-side — same background, same text colors, same accent tones
- **SC-004**: Inter font is confirmed as the rendered typeface on all text elements — verifiable via computed styles in DevTools
- **SC-005**: Zero instances of `#FFFFFF` or `rgb(255,255,255)` appear as text color in any component — verifiable via DevTools search
- **SC-006**: The app builds and serves without errors or warnings related to missing tokens or CSS variables

## Assumptions

- This is a dark-only theme for now — no light mode toggle is needed. All values go directly in `:root` (no `.dark` class required).
- The Warm Parchment (light) theme will be implemented in a future spec; this spec only covers Dark Glass Teal.
- The prototype's inline `dark` object values are the definitive source of truth for exact color values, taking precedence over any slight discrepancies in the design doc.
- The sampler page is a development tool, not a production page — it does not need to be polished or accessible beyond developer use.
- Glass panel effects (backdrop-blur on Cards) are out of scope — the sampler page uses the atmospheric background but Cards do not yet get the glass treatment.

## Scope Boundaries

### In Scope
- CSS custom property definitions for all Dark Glass Teal tokens
- shadcn variable mapping to the custom palette
- Inter font loading and application
- Type scale definitions
- Component sampler page at `/preview` with Button/Card/Input
- Atmospheric background on sampler page (gradient + vignette)

### Out of Scope
- Glass panel / backdrop-blur effects on Cards (spec 003)
- Component-level styling overrides beyond what token mapping provides (spec 004)
- Dashboard shell layout (spec 005)
- Motion / transitions (spec 006)
- Light theme (Warm Parchment) implementation
- Background gradient as a global layout feature
