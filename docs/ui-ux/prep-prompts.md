# Spec Kit Prep Prompts — UI/UX Implementation

## Overview

**Source:** `docs/ui-ux/ui-roadmap.md` (derived from `docs/ui-ux/ui-ux-design-doc.md`)
**Prerequisite:** `001-shadcn-ui-setup` must be complete (shadcn/ui initialized with defaults, Button/Card/Input installed)

**Strategy:** Group the 10 roadmap features into 5 atomic specs. Each spec produces a testable deliverable. Feed them into Spec Kit sequentially after 001 merges. For each spec, run `specify` → review → `plan` → review → `tasks` → `implement`.

**Resolved decisions:**

1. **Font choice:** **Inter** — clean, neutral, highly legible. ✅ Resolved
2. **Theme system:** Dual theme — Dark Glass Teal + Light "Warm Parchment" (soft creams, oxidized copper accent). Spec 1 tokens must cover both.
3. **Sidebar behavior:** Collapsible and expandable (default expanded on desktop).
4. **Accent strength:** Premium/subtle — outlined/washed primary buttons.

---

## Spec 1: Design Tokens & Typography (Roadmap Features 1–2)

> **Branch:** `002-design-tokens-typography`
> **Depends on:** `001-shadcn-ui-setup`
> **Why together:** Both modify `globals.css` and define the foundational visual language. Typography tokens depend on color tokens. Doing them together avoids rewriting `globals.css` twice.

### Specify Prompt

Feed this to `/speckit.specify`:

```
## Feature: Dark Glass Teal Design Tokens & Typography

### User Story
As a developer, I want the project's color palette, text styles, and font configured as CSS variables so that every component and page automatically renders in the "Dark Glass Teal" aesthetic without ad-hoc color values.

### Description
Replace the default shadcn/ui theme variables in `globals.css` with the Dark Glass Teal palette defined in `docs/ui-ux/ui-ux-design-doc.md`. This includes neutral backgrounds (blue-green charcoal family), muted text colors, barely-there borders, teal accent family, and state colors (focus ring, hover tint, active surface). Map these custom tokens to shadcn's expected CSS variables (--background, --primary, --border, etc.) so all installed components pick up the new theme automatically.

Additionally, install and configure the chosen primary font (Inter), define the type scale (page title, section title, body, label), and enforce the typography rules (no pure white text, short lines, calm weight).

### Acceptance Criteria
- [ ] `globals.css` contains all Dark Glass Teal color tokens as CSS variables
- [ ] shadcn CSS variables (--background, --foreground, --primary, --card, --popover, --border, --ring, --muted, --accent, --destructive) map to the custom palette
- [ ] Custom tokens (--bg-0 through --bg-3, --text-strong/--text/--text-muted/--text-faint, --accent-0 through --accent-3, --border-subtle/--border-default/--divider) are defined and available
- [ ] State color tokens (focus ring, hover tint, active/selected surface) are defined
- [ ] The chosen font is loaded and applied as the default body font
- [ ] Type scale utilities or classes exist for page title (24-32px/500-600), section title (14-16px/500), body (12-14px/400), and label (11-12px/450-500)
- [ ] The preview page (from 001) renders with the new dark theme and correct typography
- [ ] No pure white (#FFFFFF) is used for body or heading text
- [ ] `npm run dev` runs without errors
- [ ] Tailwind utility classes referencing the custom tokens compile correctly

### Out of Scope
- Glass panel / backdrop-blur effects (next spec)
- Background gradient, vignette, or noise layers (next spec)
- Dashboard shell layout (sidebar, tabs)
- Component-level styling beyond what token mapping provides automatically
- Motion / transitions
```

### Plan Prompt

Feed this to `/speckit.plan`:

```
## Plan: Dark Glass Teal Design Tokens & Typography

### Technical Context
- shadcn/ui is already initialized (from 001) with default zinc theme in `app/src/app/globals.css`.
- shadcn init wrote a full Tailwind v4 theme block: `@import "tailwindcss"`, `@import "tw-animate-css"`, `@custom-variant dark`, `@theme inline { ... }`, `:root` and `.dark` blocks with OKLCH values, and `@layer base`.
- Components (Button, Card, Input) reference Tailwind utilities that resolve to CSS variables — changing variable values changes all component appearances automatically.
- The design doc palette is in `docs/ui-ux/ui-ux-design-doc.md` §2 (Color System) and §4 (Typography).
- Tailwind v4 uses CSS variable syntax and `@theme inline` blocks.
- The project uses pure JavaScript, Next.js App Router, `next/font` for font loading.
- This is a dark-only theme (single fixed theme — no light mode toggle needed).

### Implementation Constraints
- **Stack:** Tailwind CSS v4, shadcn/ui CSS variable system, `next/font` (or Google Fonts import)
- **Conventions:** All colors driven through CSS variables — no ad-hoc hex values in components. Tailwind v4 `@theme inline` syntax.
- **Reference:** `docs/ui-ux/ui-ux-design-doc.md` §2 for exact hex values, §4 for type scale, §10 for shadcn variable mapping

### Design Doc Color Values (for reference)
**Neutrals:** bg-0 `#131A1D`, bg-1 `#1B2326`, bg-2 `#202A2E`, bg-3 `#243036`
**Text:** text-strong `#C3C7CA`, text `#AAB2B6`, text-muted `#7F8A90`, text-faint `#5E6A71`
**Borders:** border-subtle `rgba(255,255,255,0.06)`, border-default `rgba(255,255,255,0.10)`, divider `rgba(255,255,255,0.05)`
**Accents:** accent-0 `#A5BCC0`, accent-1 `#6A9CA5`, accent-2 `#65939C`, accent-3 `#94AAAD`
**States:** focus ring `rgba(106,156,165,0.45)`, hover tint `rgba(165,188,192,0.06)`, active surface `rgba(106,156,165,0.18)`

### shadcn Variable Mapping (from design doc §10)
- `--background` → bg-0 | `--foreground` → text
- `--card` → glass surface alpha (for now, use bg-1 solid; glass alpha comes in next spec)
- `--popover` → slightly brighter surface (bg-2)
- `--primary` → accent-1 | `--primary-foreground` → bg-0
- `--border` → border-subtle | `--ring` → focus ring
- `--muted` → bg-2 | `--muted-foreground` → text-muted
- `--accent` → active surface | `--accent-foreground` → text-strong
- `--destructive` → a muted red that fits the palette (e.g., `#A55A5A`)

### Files to create or modify
- `app/src/app/globals.css` (rewrite theme variables)
- `app/src/app/layout.js` (swap font from Geist to chosen font via `next/font`)

### Files NOT to modify
- Component files (`button.jsx`, `card.jsx`, `input.jsx`) — they pick up changes via CSS variables
- `components.json`, `jsconfig.json`
- Database files, API routes, docs

### Technical Requirements
1. Replace the `:root` and `.dark` variable blocks in `globals.css` with the Dark Glass Teal palette. Since this is dark-only, put all values in `:root` directly (no `.dark` toggle needed).
2. Keep the `@import "tailwindcss"`, `@import "tw-animate-css"`, and `@custom-variant dark` lines from the shadcn init.
3. Update the `@theme inline` block to map custom tokens to Tailwind utilities.
4. Add custom CSS properties for the extended palette (--bg-0 through --bg-3, --accent-0 through --accent-3, etc.) alongside the standard shadcn variables.
5. In `layout.js`, replace Geist font imports with the chosen font using `next/font/google` (or `next/font/local`). Set the CSS variable (e.g., `--font-sans`).
6. Define type scale as either Tailwind utilities in `@theme inline` or as CSS custom properties / utility classes in `globals.css`.
7. Ensure `@layer base` applies `bg-background text-foreground` to the body.

### Verification
- `npm run dev` starts without errors
- Preview page renders with dark charcoal background, muted teal accents, and correct font
- Button "primary" variant shows desaturated teal background (accent-1)
- Input focus state shows teal ring
- No pure white text visible on any component
- Browser DevTools shows CSS variables correctly set on `:root`
- Tailwind utility classes like `bg-background`, `text-foreground`, `border-border` resolve to the new palette values
```

---

## Spec 2: Background Atmosphere & Glass Panels (Roadmap Features 3–4)

> **Branch:** `003-atmosphere-glass-panels`
> **Depends on:** `002-design-tokens-typography`
> **Why together:** The glass panel effect (backdrop-blur) only looks correct when the atmospheric background layers are behind it. Building them together lets you verify the glass-over-gradient depth immediately.

### Specify Prompt

Feed this to `/speckit.specify`:

```
## Feature: Background Atmosphere & Glass Panel System

### User Story
As a user, I want the app to have an immersive dark background with depth and "smoked glass" content panels so that the interface feels like a premium dark ops console rather than a flat web page.

### Description
Build the atmospheric background layer that sits behind all content: a vertical gradient from bg-0 to bg-1, a vignette overlay darkening the edges, and an optional noise texture for anti-banding. On top of this, create the "glass panel" system — a reusable surface treatment using semi-transparent backgrounds with backdrop-blur, faint borders, and soft shadows. Apply this glass treatment to the shadcn Card component. Define the depth hierarchy: background → glass card → inner section → hover/selected overlay.

### Acceptance Criteria
- [ ] Root layout has a vertical gradient background (bg-0 → bg-1)
- [ ] A vignette overlay darkens the viewport edges (does not block pointer events)
- [ ] Glass panel class/styles produce a "smoked glass" effect: semi-transparent background, backdrop-blur, faint border, soft shadow, inner highlight
- [ ] The shadcn Card component uses the glass panel treatment
- [ ] Card corner radius is 16-20px
- [ ] Depth hierarchy is visually clear: background → glass card → inner section surface
- [ ] The preview page demonstrates the glass card effect over the gradient background
- [ ] `npm run dev` runs without errors
- [ ] No performance issues from backdrop-filter on desktop

### Out of Scope
- Geometric accent layer (deferred/optional)
- Component theming beyond Card (next spec)
- Dashboard shell layout (sidebar, tabs)
- Responsive behavior
- Motion / transitions
```

### Plan Prompt

Feed this to `/speckit.plan`:

```
## Plan: Background Atmosphere & Glass Panel System

### Technical Context
- Design tokens and font are already configured (from Spec 1 / 002).
- Color tokens --bg-0 (`#131A1D`) and --bg-1 (`#1B2326`) are available as CSS variables.
- Border token --border-default (`rgba(255,255,255,0.10)`) is available.
- Card component exists at `app/src/components/ui/card.jsx` (from 001).
- Design doc specs are in `docs/ui-ux/ui-ux-design-doc.md` §3 (Background) and §6 (Glass/Shadows).
- Preview page exists at `app/src/app/preview/page.js`.

### Implementation Constraints
- **Stack:** Tailwind v4 utilities, CSS custom properties, `::before`/`::after` pseudo-elements
- **Conventions:** All overlays must have `pointer-events: none`. Colors from tokens only — no ad-hoc values. Keep glass styles reusable.
- **Reference:** Design doc §3 for background recipe, §6 for glass panel spec and shadow recipe

### Design Doc Values (for reference)
**Background:** bg-0 → bg-1 vertical gradient, vignette (radial darkening at edges), optional noise at 2-4% opacity
**Glass panel:** background `rgba(27,35,38,0.55)`, `backdrop-filter: blur(10px)`, border-default, shadow `0 16px 50px rgba(0,0,0,0.55)`, inner highlight `inset 0 1px 0 rgba(255,255,255,0.04)`
**Card:** corner radius 16-20px, minimal header decoration
**Depth:** background → glass card → inner section (slightly darker) → hover overlay (accent wash)

### Files to create or modify
- `app/src/app/globals.css` (add background gradient, vignette overlay, glass panel utility class, inner-section surface)
- `app/src/app/layout.js` (add wrapper div for gradient + vignette pseudo-elements if needed)
- `app/src/components/ui/card.jsx` (apply glass panel styles — backdrop-blur, alpha background, custom shadow, inner highlight, updated border-radius)
- `app/src/app/preview/page.js` (update to showcase glass card on gradient background)

### Files NOT to modify
- `button.jsx`, `input.jsx` (component theming is next spec)
- Database files, API routes, docs
- `components.json`, `jsconfig.json`

### Technical Requirements
1. In `globals.css` or `layout.js`, apply the bg-0 → bg-1 vertical gradient to the page background (the root `<body>` or a full-viewport wrapper).
2. Add a `::before` pseudo-element on the root wrapper for the vignette effect: a radial gradient from transparent center to darker edges, full viewport, `pointer-events: none`, `position: fixed`.
3. Optionally add a `::after` for noise texture at 2-4% opacity (can use a CSS-only noise technique or a tiny repeating image). Mark as optional — skip if it adds complexity without clear benefit.
4. Define a `.glass-panel` utility class (or use Tailwind's `@layer components`) with the glass spec values: `rgba(27,35,38,0.55)` background, `backdrop-filter: blur(10px)`, border, shadow, inner highlight.
5. Update `card.jsx` to incorporate the glass panel treatment. This may mean adding the glass classes to the Card's root element or adjusting its `cn()` call to include glass styles by default.
6. Set Card border-radius to 16-20px (e.g., `rounded-2xl` or a custom radius token).
7. Define an "inner section" surface style (slightly darker than glass, e.g., `rgba(19,26,29,0.4)`) for nested content areas within cards.
8. Update the preview page to show a Card (or multiple Cards) on the atmospheric background so the glass effect is visible.

### Verification
- `npm run dev` starts without errors
- Preview page shows dark gradient background with visible vignette darkening at edges
- Card components appear as "smoked glass" — you can faintly see the background through them
- Card has visible soft shadow and faint border
- Card corner radius is noticeably rounded (16-20px)
- Scrolling content behind a glass card shows the blur effect
- No pointer event issues — clicking through vignette/noise overlays works normally
- DevTools shows `backdrop-filter: blur(10px)` on Card elements
```

---

## Spec 3: Component Theming (Roadmap Feature 5)

> **Branch:** `004-component-theming`
> **Depends on:** `003-atmosphere-glass-panels`
> **Why standalone:** This is focused work on individual component styling. It's a natural boundary — tokens and atmosphere are set, now apply the aesthetic to every interactive primitive.

### Specify Prompt

Feed this to `/speckit.specify`:

```
## Feature: Dark Glass Teal Component Theming

### User Story
As a user, I want buttons, inputs, dropdowns, labels, and dividers to match the Dark Glass Teal aesthetic so that every interactive element feels cohesive with the glass panel design.

### Description
Apply the design doc's component specifications to all shadcn/ui primitives. This includes: primary buttons with desaturated teal fill and refined hover states; ghost/outline secondary buttons; form inputs with alpha backgrounds, custom borders, and teal focus rings; select/dropdown with glass menu surfaces and accent hover states; labels styled small and muted; and separators using the faint divider token. Install any additional shadcn components needed (Select, Label, Textarea, Separator). All component corner radii should be 10-14px for inputs/buttons.

### Acceptance Criteria
- [ ] Primary Button: desaturated teal background (accent-1), near-dark or text-strong text, hover brightens + subtle lift
- [ ] Secondary/Ghost Button: border only, faint hover wash, no loud fill
- [ ] Button and Input corner radius: 10-14px
- [ ] Input: alpha background (bg-0 with alpha), subtle border, text token for value, text-faint for placeholder
- [ ] Input focus: border shifts to accent teal, soft focus ring
- [ ] Textarea: same treatment as Input
- [ ] Select trigger: styled like an Input
- [ ] Select dropdown menu: slightly brighter glass surface, accent-1 wash on hover, stronger wash + text-strong on selected
- [ ] Label: small (11-12px), muted (text-muted), weight 450-500
- [ ] Separator: uses divider token (very faint)
- [ ] All new components generated as `.jsx` (no `.tsx`)
- [ ] Preview page updated to display all new component variants
- [ ] `npm run dev` runs without errors

### Out of Scope
- Dashboard shell layout (sidebar, tabs)
- Motion / transitions (separate spec)
- Responsive behavior
- Any app-specific composite components
```

### Plan Prompt

Feed this to `/speckit.plan`:

```
## Plan: Dark Glass Teal Component Theming

### Technical Context
- Design tokens, glass panel system, and atmospheric background are already in place (from Specs 1-2 / branches 002-003).
- Existing components: Button (`button.jsx`), Card (`card.jsx`), Input (`input.jsx`) — all `.jsx`.
- Components to add via `npx shadcn@latest add`: `select`, `label`, `textarea`, `separator`.
- shadcn uses `components.json` with `"tsx": false` — new components will generate as `.jsx`.
- Component styling specs are in `docs/ui-ux/ui-ux-design-doc.md` §7 (Components).
- Components use `cn()` from `@/lib/utils` for class merging. Override styles by editing the default classes in each component file.

### Implementation Constraints
- **Stack:** shadcn/ui components, Tailwind v4 utilities, CSS variables from design tokens
- **Conventions:** Style overrides go in the component `.jsx` files via `cn()` defaults, not in globals.css. Use token-based classes wherever possible (e.g., `text-muted-foreground` instead of hardcoded hex).
- **Reference:** Design doc §7.1 (Sidebar — skip for now), §7.4 (Form fields), §7.5 (Select), §7.6 (Primary button), §7.7 (Secondary/Ghost button), §7.8 (Dividers), and §5 (Layout — corner radius rules)

### Design Doc Values (for reference)
**Button primary:** background accent-1 (desaturated), text bg-0 or text-strong, hover accent-0 wash + subtle lift
**Button ghost:** border only + faint hover wash
**Input:** bg `rgba(19,26,29,0.35)`, border `rgba(255,255,255,0.08)`, text: text token, placeholder: text-faint, focus border `rgba(106,156,165,0.45)`
**Select menu:** slightly brighter glass surface, hovered option accent-1 wash, selected option stronger wash + text-strong
**Label:** 11-12px, weight 450-500, text-muted
**Separator:** divider token (`rgba(255,255,255,0.05)`)
**Corner radius:** inputs/buttons 10-14px

### Files to create or modify
- `app/src/components/ui/button.jsx` (modify default classes for primary/ghost/outline variants)
- `app/src/components/ui/input.jsx` (modify default classes for bg, border, focus ring)
- `app/src/components/ui/select.jsx` (NEW — install via shadcn, then modify trigger + menu + item styles)
- `app/src/components/ui/textarea.jsx` (NEW — install, modify same as input)
- `app/src/components/ui/label.jsx` (NEW — install, modify size/weight/color)
- `app/src/components/ui/separator.jsx` (NEW — install, modify to use divider token)
- `app/src/app/globals.css` (may need additional CSS custom properties for alpha backgrounds if not already covered by tokens)
- `app/src/app/preview/page.js` (add sections for new components)

### Files NOT to modify
- `card.jsx` (already themed in Spec 2)
- Database files, API routes, docs
- `components.json` (already configured)

### Technical Requirements
1. Install new components: `npx shadcn@latest add select textarea label separator`
2. Verify all generated files are `.jsx` — rename if `.tsx` was generated.
3. Edit `button.jsx`:
   - Default/primary variant: set background to accent-1 color, text to near-dark, hover to accent-0 wash, add subtle `translate-y` or shadow lift on hover. Corner radius ~12px (`rounded-xl`).
   - Ghost variant: transparent bg, border-default border, faint accent hover wash.
   - Outline variant: similar to ghost but more visible border.
   - Ensure no variant uses loud/bright fills — keep "refined, not loud."
4. Edit `input.jsx`:
   - Background: `rgba(19,26,29,0.35)` (may need a CSS variable or inline style for alpha).
   - Border: `rgba(255,255,255,0.08)`.
   - Placeholder color: text-faint.
   - Focus: border to `rgba(106,156,165,0.45)`, soft ring.
   - Corner radius ~12px.
5. Edit `textarea.jsx`: same treatment as input.
6. Edit `select.jsx`:
   - Trigger: looks like an input (same bg, border, radius).
   - Content/menu: slightly brighter glass surface (bg-2 with alpha or brighter glass).
   - Item hover: accent-1 wash background.
   - Item selected: stronger accent wash + text-strong.
7. Edit `label.jsx`: set `text-xs` or `text-[11px]`, `font-medium`, `text-muted-foreground`.
8. Edit `separator.jsx`: set to use divider color (`rgba(255,255,255,0.05)`).
9. Update preview page to include sections for Select, Textarea, Label, and Separator with representative examples.

### Verification
- `npm run dev` starts without errors
- Preview page shows all components with Dark Glass Teal styling
- Primary button has teal background that's desaturated (not neon)
- Ghost button is subtle — border visible, no fill
- Input has dark alpha background, visible on glass cards, teal focus ring on click
- Select dropdown opens with glass-like menu, items highlight with teal wash on hover
- Labels are small, muted, readable
- Separators are barely visible (not thick lines)
- No `.tsx` files exist: `find app -name "*.tsx"` returns empty
- All components maintain their accessibility (focus visible, proper ARIA from radix-ui)
```

---

## Spec 4: Dashboard Shell Layout (Roadmap Feature 6)

> **Branch:** `005-dashboard-shell`
> **Depends on:** `004-component-theming`
> **Why standalone:** The shell is a structural/layout feature, distinct from visual theming. It introduces the sidebar, tab navigation, and content area — the primary app architecture the user will interact with for all subsequent features.

### Specify Prompt

Feed this to `/speckit.specify`:

```
## Feature: Dashboard Shell Layout

### User Story
As a user, I want the app to have a sidebar navigation, tabbed content area, and consistent layout structure so that I can navigate between sections (Resources, Clients, Inbox) using a professional dashboard interface.

### Description
Build the primary app shell: a left sidebar with icon navigation, a top tab bar inside the main content panel, and a scrollable content area. The sidebar uses lucide-react icons, with states for default (muted), hover (brighter + highlight), and active (accent wash + strong text). The tab bar uses thin underline or subtle pill indicators. The content area supports 2-column form layouts. Answer open question #3 (sidebar always visible vs collapsible) before starting. The outer shell container uses large corner radius (20-28px). All spacing follows the 8px grid.

### Acceptance Criteria
- [ ] App shell has left sidebar + main content area layout
- [ ] Sidebar displays navigation items with lucide-react icons
- [ ] Sidebar nav states work: default (muted), hover (brighter + highlight bar), active (accent wash + text-strong)
- [ ] Tab bar renders inside main content panel with active/inactive states
- [ ] Active tab: text-strong + accent-1 indicator (underline or pill)
- [ ] Inactive tab: text-muted
- [ ] Main content area scrolls independently from sidebar
- [ ] Sidebar is fixed on desktop (answer open question #3 for collapsibility)
- [ ] Outer shell container has 20-28px corner radius
- [ ] 8px spacing grid is used throughout
- [ ] Navigation items reflect app sections: Resources, Inbox, Clients, Settings (placeholder routes)
- [ ] `npm run dev` runs without errors

### Out of Scope
- Actual page content for Resources, Inbox, Clients, Settings (just placeholder text)
- Responsive behavior (tablet/mobile — separate spec)
- Motion / transitions
- Routing logic (just visual shell with placeholder links)
```

### Plan Prompt

Feed this to `/speckit.plan`:

```
## Plan: Dashboard Shell Layout

### Technical Context
- All design tokens, glass panels, and component theming are complete (from Specs 1-3 / branches 002-004).
- lucide-react is already installed (came with shadcn/ui in 001).
- shadcn has a `Tabs` component and `NavigationMenu` — may use those or build custom.
- Shell spec is in `docs/ui-ux/ui-ux-design-doc.md` §5 (Layout), §7.1 (Sidebar), §7.2 (Tabs).
- App uses Next.js App Router — the shell should be part of the root layout or a layout group.
- The preview page should remain accessible outside the dashboard shell (it's a dev tool).

### Implementation Constraints
- **Stack:** Next.js App Router layouts, Tailwind v4, shadcn/ui Tabs, lucide-react icons
- **Conventions:** 8px spacing grid (Tailwind defaults), glass panel for sidebar/content areas where appropriate, token-based colors only
- **Reference:** Design doc §5 (Layout & Spacing), §7.1 (Sidebar), §7.2 (Tabs)

### Design Doc Values (for reference)
**Shell:** Left sidebar + top tabs + main content area
**Sidebar:** Icon rail or wider with icons + labels, icons small/monochrome/muted. Default: text-muted. Hover: brighter + faint highlight bar. Active: accent wash + text-strong.
**Tabs:** Thin underline or subtle pill. Active: text-strong. Inactive: text-muted. Indicator: accent-1 at low opacity.
**Spacing:** 8px grid system. Outer container radius: 20-28px. Cards: 16-20px.
**Desktop:** Sidebar fixed, main content scrolls.

### Nav Items (MVP sections)
- Resources (main catalog) — icon: `BookOpen` or `Database`
- Inbox (pending resources) — icon: `Inbox`
- Clients — icon: `Users`
- Settings — icon: `Settings`

### Files to create or modify
- `app/src/app/(dashboard)/layout.js` (NEW — dashboard layout with sidebar + content area)
- `app/src/components/sidebar.jsx` (NEW — sidebar navigation component)
- `app/src/components/tab-nav.jsx` (NEW — tab navigation component, or use shadcn Tabs)
- `app/src/app/(dashboard)/page.js` (NEW — redirect or default dashboard view)
- `app/src/app/(dashboard)/resources/page.js` (NEW — placeholder)
- `app/src/app/(dashboard)/inbox/page.js` (NEW — placeholder)
- `app/src/app/(dashboard)/clients/page.js` (NEW — placeholder)
- `app/src/app/(dashboard)/settings/page.js` (NEW — placeholder)
- `app/src/app/layout.js` (may need adjustment to ensure dashboard layout wraps correctly)
- Install shadcn Tabs if not already: `npx shadcn@latest add tabs`

### Files NOT to modify
- Component files from previous specs (button, card, input, select, etc.)
- `globals.css` (tokens already set)
- Database files, API routes, docs
- `app/src/app/preview/page.js` (keep outside dashboard shell via route group)

### Technical Requirements
1. Create a `(dashboard)` route group in `app/src/app/` to hold the shell layout. The preview page at `app/src/app/preview/` stays outside this group.
2. Create `(dashboard)/layout.js` with a flex layout: sidebar (fixed width) + main content (flex-grow, overflow-y scroll).
3. Outer container: large corner radius (e.g., `rounded-3xl`), slight glass treatment if it looks good, or just the gradient background showing through.
4. Build `sidebar.jsx`:
   - Vertical list of nav items, each with a lucide-react icon + label text.
   - Use Next.js `Link` for navigation. Determine active state from `usePathname()`.
   - Default state: icon + text in text-muted.
   - Hover: brighten text + faint accent highlight bar behind item (120-180ms transition).
   - Active: accent wash background + text-strong.
   - Fixed position on desktop, does not scroll with content.
5. Build tab navigation (or install shadcn Tabs and customize):
   - Sits at top of main content area.
   - Active tab: text-strong + accent-1 underline or pill at low opacity.
   - Inactive: text-muted.
   - For MVP, tabs may be secondary navigation within a section (e.g., within Resources: "All", "Needs Review", "Archived"). Or tabs could be the primary nav if sidebar is icon-only. Decide based on open question #3 answer.
6. Create placeholder pages for each section with just a heading (e.g., `<h1>Resources</h1>`).
7. Ensure sidebar width is appropriate — ~60px for icon-only, ~220px for icon + label.

### Verification
- `npm run dev` starts without errors
- Navigating to `/` shows the dashboard shell with sidebar and content area
- Clicking sidebar items navigates between placeholder pages
- Active sidebar item shows accent wash and strong text
- Hovering sidebar items shows highlight transition
- Main content scrolls independently from sidebar
- Preview page at `/preview` still works and is NOT wrapped in the dashboard shell
- 8px spacing grid is visually consistent
- Outer container has visible large corner radius
```

---

## Spec 5: Interaction Polish, Responsive, & Accessibility (Roadmap Features 7–9)

> **Branch:** `006-polish-responsive-a11y`
> **Depends on:** `005-dashboard-shell`
> **Why together:** These are all cross-cutting polish passes over the existing UI. Motion, responsive, and accessibility each touch the same components and layout. Doing them together avoids re-visiting every file three times.

### Specify Prompt

Feed this to `/speckit.specify`:

```
## Feature: Interaction Polish, Responsive Behavior & Accessibility

### User Story
As a user, I want smooth, calm transitions on hover and menu interactions, a layout that adapts to tablet and mobile screens, and accessible focus states and touch targets so that the app feels polished and usable across devices.

### Description
Apply the "calm and slow" motion layer from the design doc: 120-180ms hover transitions, 160-220ms menu/dialog animations, subtle accent washes on hover (no scale-jumps). Implement responsive breakpoints: tablet (sidebar collapses to icon rail, forms become 1-column) and mobile (sidebar becomes bottom nav or drawer, tabs become horizontally scrollable, touch targets ≥ 40px). Perform an accessibility pass: verify color contrast ≥ 4.5:1 for body text, ensure all focusable elements show visible accent ring, confirm logical tab order across sidebar/tabs/content.

### Acceptance Criteria
**Motion:**
- [ ] All interactive elements have 120-180ms hover transitions
- [ ] Hover effect: text brightens slightly + soft accent wash (no scale-jumps)
- [ ] Dropdown/popover open/close animates at 160-220ms with fade + subtle translate
- [ ] Dialog/modal has backdrop fade at similar timing

**Responsive:**
- [ ] Desktop: full sidebar + scrollable content (no changes from Spec 4)
- [ ] Tablet: sidebar collapses to icon rail (icons only, no labels)
- [ ] Tablet: forms switch to 1-column layout
- [ ] Mobile: sidebar becomes bottom nav bar or slide-out drawer
- [ ] Mobile: tab bar becomes horizontally scrollable
- [ ] Mobile: touch targets ≥ 40px on all interactive elements
- [ ] Glass cards remain on all breakpoints (reduce blur on mobile if performance issues)

**Accessibility:**
- [ ] Body text on primary surfaces achieves ≥ 4.5:1 contrast ratio
- [ ] All focusable elements show visible accent ring (teal) on focus
- [ ] Tab order is logical: sidebar → tabs → content (or bottom nav → content on mobile)
- [ ] Dropdown/select items have clear hover and selected states
- [ ] `npm run dev` runs without errors

### Out of Scope
- Page-level transitions (220-320ms section transitions — deferred/optional)
- Marketing landing page (Feature 10 — deferred)
- Any new components or features
```

### Plan Prompt

Feed this to `/speckit.plan`:

```
## Plan: Interaction Polish, Responsive Behavior & Accessibility

### Technical Context
- All design tokens, components, glass panels, and dashboard shell are complete (from Specs 1-4 / branches 002-005).
- Motion specs are in `docs/ui-ux/ui-ux-design-doc.md` §8 (Motion & Interaction).
- Responsive specs are in §9 (Responsive Behavior).
- Accessibility specs are in §12 (Accessibility Minimums).
- shadcn/ui components already have basic accessibility from Radix UI primitives (focus management, ARIA attributes). This spec is about verifying and enhancing.
- Tailwind v4 provides responsive breakpoints and transition utilities.

### Implementation Constraints
- **Stack:** Tailwind v4 responsive utilities, CSS transitions, media queries
- **Conventions:** No bouncy/spring animations. Calm and slow. Keep glass effects but allow performance fallback on mobile. No JS animation libraries — CSS transitions only.
- **Reference:** Design doc §8, §9, §12

### Design Doc Values (for reference)
**Motion:** Hover 120-180ms, menu open/close 160-220ms, page transitions 220-320ms (optional). Hover: brighten text + soft accent wash. Active: stronger wash, not scale-jumps.
**Responsive:** Desktop-first. Tablet: sidebar → icon rail, forms → 1-column. Mobile: sidebar → bottom nav/drawer, tabs → horizontal scroll, touch targets ≥ 40px. Keep glass, reduce blur if needed.
**Accessibility:** Body text ≥ 4.5:1 contrast. Focus ring visible (accent). Hit targets ≥ 40px for touch.

### Files to create or modify
- `app/src/app/globals.css` (add transition utility classes, responsive overrides for glass blur)
- `app/src/components/sidebar.jsx` (add transitions, responsive collapse to icon rail / bottom nav)
- `app/src/components/tab-nav.jsx` (add horizontal scroll on mobile)
- `app/src/app/(dashboard)/layout.js` (responsive layout adjustments)
- `app/src/components/ui/button.jsx` (add hover transition timing)
- `app/src/components/ui/input.jsx` (add focus transition timing)
- `app/src/components/ui/select.jsx` (add menu animation, transition timing)
- `app/src/components/ui/card.jsx` (responsive blur fallback)

### Files NOT to modify
- Database files, API routes, docs
- `components.json`, `jsconfig.json`

### Technical Requirements
**Motion (all components):**
1. Add `transition-all duration-150` (or similar 120-180ms) to Button, Input, Select trigger, and sidebar nav items.
2. Ensure hover states use `ease-out` or `ease-in-out` timing.
3. For Select/Dropdown menu open/close: add CSS transition or Radix animation with ~180ms duration, fade + subtle translateY.
4. Avoid any `transform: scale()` on hover — only brightness/color shifts and subtle translateY lift (1-2px) on primary buttons.

**Responsive:**
5. Define breakpoints: tablet ~768px, mobile ~640px (use Tailwind's `md:` and `sm:` or custom).
6. Sidebar responsive behavior:
   - Desktop (≥1024px): full sidebar with icons + labels.
   - Tablet (768-1023px): collapse to icon rail (~60px width, icons only, tooltip on hover for labels).
   - Mobile (<768px): hide sidebar, show bottom navigation bar with icons + small labels.
7. Tab navigation: on mobile, make the tab container `overflow-x-auto` with `whitespace-nowrap` for horizontal scroll.
8. Form layouts: on tablet/mobile, force 1-column (remove any grid-cols-2 at smaller breakpoints).
9. Glass cards: keep on all breakpoints. If mobile performance is poor, add `@media (max-width: 640px) { .glass-panel { backdrop-filter: blur(4px); } }` to reduce blur radius.

**Accessibility:**
10. Check contrast ratios: `text` (#AAB2B6) on `bg-1` (#1B2326) — verify ≥ 4.5:1. If not, adjust text color slightly brighter.
11. Ensure all `<button>`, `<input>`, `<select>`, `<a>` elements have visible focus ring using the accent focus ring token.
12. Verify tab order: sidebar items → tab items → main content interactive elements. Adjust `tabIndex` if needed.
13. Ensure all touch targets on mobile are ≥ 40px (min-height, min-width, or padding).
14. Verify Select/Dropdown items have distinct hover (accent wash) and selected (stronger wash + text-strong) states for keyboard navigation.

### Verification
- `npm run dev` starts without errors
- Desktop: full sidebar, all transitions smooth at ~150ms
- Resize to tablet width: sidebar collapses to icon rail, content area expands
- Resize to mobile width: sidebar disappears, bottom nav appears, tabs scroll horizontally
- Click/tap all interactive elements — no scale-jumps, only color/brightness transitions
- Tab through the entire page with keyboard — focus ring visible on every interactive element
- Use browser DevTools accessibility audit or Lighthouse — no critical contrast failures
- Select dropdown opens/closes with smooth fade animation
- All touch targets on mobile view are ≥ 40px (inspect with DevTools)
```

---

## Feeding Order & Notes

### Sequence

| #   | Branch                         | Spec                                 | Roadmap Features | Depends On            |
| --- | ------------------------------ | ------------------------------------ | ---------------- | --------------------- |
| 1   | `002-design-tokens-typography` | Design Tokens & Typography           | 1, 2             | `001-shadcn-ui-setup` |
| 2   | `003-atmosphere-glass-panels`  | Background Atmosphere & Glass Panels | 3, 4             | 002                   |
| 3   | `004-component-theming`        | Component Theming                    | 5                | 003                   |
| 4   | `005-dashboard-shell`          | Dashboard Shell Layout               | 6                | 004                   |
| 5   | `006-polish-responsive-a11y`   | Polish, Responsive & Accessibility   | 7, 8, 9          | 005                   |

> **Feature 10 (Marketing/Landing Page)** is deferred. Not included here. Can be specced later if needed.

### Workflow per Spec

1. **`/speckit.specify`** — paste the Specify prompt, review the output
2. **`/speckit.clarify`** — run if the spec has ambiguities
3. **`/speckit.plan`** — paste the Plan prompt, review the output
4. **`/speckit.tasks`** — let Spec Kit break the plan into tasks, review
5. **`/speckit.analyze`** — cross-check spec/plan/tasks consistency
6. **`/speckit.implement`** — execute tasks
7. **Verify** — run acceptance checks manually
8. **Commit & merge** — one branch per spec

### Resolved Decisions (see `docs/ui-ux/ui-ux-design-doc.md` §14)

1. **Font:** **Inter** ✅
2. **Theme:** Dual — Dark Glass Teal + Light Warm Parchment (oxidized copper accent)
3. **Sidebar:** Collapsible + expandable (default expanded)
4. **Accent:** Premium/subtle (outlined/washed)
