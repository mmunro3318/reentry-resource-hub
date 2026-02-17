# UI/UX Implementation Roadmap

Derived from `docs/ui-ux-design-doc.md` ("Dark Glass Teal Dashboard").
Organized into features with tasks and subtasks, sequenced by dependency order.

---

## Feature 1: Design Token Foundation

Establish the CSS variable system that drives every component and surface.

### 1.1 Define Color Tokens in `app/globals.css`

- [ ] Add neutral palette variables (`--bg-0` through `--bg-3`)
- [ ] Add text color variables (`--text-strong`, `--text`, `--text-muted`, `--text-faint`)
- [ ] Add border/divider variables (`--border-subtle`, `--border-default`, `--divider`)
- [ ] Add accent teal family variables (`--accent-0` through `--accent-3`)
- [ ] Add state color variables (focus ring, hover tint, active/selected surface)

### 1.2 Map Tokens to shadcn/ui CSS Variables

- [ ] Map `--background` → `bg-0`, `--foreground` → `text`
- [ ] Map `--card` → glass surface alpha value
- [ ] Map `--popover` → slightly stronger glass surface
- [ ] Map `--primary` → `accent-1`, `--primary-foreground` → dark text
- [ ] Map `--border` → subtle white alpha
- [ ] Map `--ring` → focus ring accent alpha
- [ ] Map `--muted`, `--muted-foreground` for secondary text/surfaces
- [ ] Map `--accent`, `--accent-foreground` for interactive highlights
- [ ] Map `--destructive` for error/danger states

### 1.3 Configure Tailwind v4 Theme Extension

- [ ] Expose custom color tokens via Tailwind CSS variable syntax so utility classes like `bg-bg-0`, `text-text-muted`, `border-border-subtle` work
- [ ] Verify token-driven utilities compile correctly in dev

---

## Feature 2: Typography System

Set up the typeface, scale, and weight rules.

### 2.1 Font Setup

- [ ] Choose and install primary font (Inter, Manrope, IBM Plex Sans, or Sora — answer open question #1)
- [ ] Add font import (Google Fonts or local) in layout root
- [ ] Set font-family on `body` via CSS variable

### 2.2 Type Scale & Weight Classes

- [ ] Define page title style: 24–32px, weight 500–600, `text-strong`
- [ ] Define section title style: 14–16px, weight 500
- [ ] Define body style: 12–14px, weight 400–450
- [ ] Define label style: 11–12px, weight 450–500, `text-muted`, optional letter-spacing
- [ ] Create utility classes or Tailwind config entries if needed

### 2.3 Typography Rules Enforcement

- [ ] Ensure no pure white (`#FFF`) on large text blocks — reserve for tiny highlights only
- [ ] Prefer short line lengths with generous spacing

---

## Feature 3: Background & Atmosphere Layer

Build the immersive dark background behind all content.

### 3.1 Base Gradient Background

- [ ] Apply `bg-0` → `bg-1` vertical gradient on root layout or body
- [ ] Ensure gradient covers full viewport height (min-height: 100vh)

### 3.2 Vignette Overlay

- [ ] Add `::before` pseudo-element on root container
- [ ] Apply radial gradient darkening at edges
- [ ] Set `pointer-events: none` so it doesn't block interaction

### 3.3 Noise Texture (Optional)

- [ ] Source or generate a subtle noise texture image
- [ ] Apply as `::after` overlay at 2–4% opacity
- [ ] Set `pointer-events: none`

### 3.4 Geometric Accent Layer (Optional/Deferred)

- [ ] Design abstract faceted polygon shapes in muted teal tones
- [ ] Position in lower portion of background, low contrast
- [ ] Keep purely decorative, behind all content

---

## Feature 4: Glass Panel System

The signature "smoked glass" card look that defines the UI.

### 4.1 Glass Panel Base Styles

- [ ] Create glass panel CSS class or component wrapper
- [ ] Set background: `rgba(27,35,38,0.55)` (bg-1 with alpha)
- [ ] Set `backdrop-filter: blur(10px)`
- [ ] Set border: `border-default` token
- [ ] Apply shadow: `0 16px 50px rgba(0,0,0,0.55)`
- [ ] Apply inner highlight: `inset 0 1px 0 rgba(255,255,255,0.04)`

### 4.2 Theme the shadcn Card Component

- [ ] Override Card styles to use glass panel spec
- [ ] Set corner radius: 16–20px
- [ ] Keep header area minimal — avoid over-decoration
- [ ] Verify CardHeader, CardContent, CardFooter spacing

### 4.3 Depth Hierarchy Surfaces

- [ ] Define "inner section" surface (slightly darker than glass panel)
- [ ] Define "hover/selected overlay" surface (accent wash)
- [ ] Ensure clear visual separation: background → glass card → inner section → overlay

---

## Feature 5: Core Component Theming

Apply the Dark Glass Teal theme to all shadcn/ui primitives.

### 5.1 Button Components

- [ ] **Primary button:** background `accent-1` (desaturated), text near-dark or `text-strong`; hover brightens to `accent-0` wash + subtle lift
- [ ] **Secondary/Ghost button:** border only + faint hover wash
- [ ] Set corner radius: 10–14px
- [ ] Ensure buttons feel "refined, not loud" — avoid bright CTAs

### 5.2 Form Input Components

- [ ] **Input background:** `rgba(19,26,29,0.35)` (bg-0 with alpha)
- [ ] **Input border:** `rgba(255,255,255,0.08)`
- [ ] **Input text:** `text` token; placeholder: `text-faint`
- [ ] **Focus state:** border shifts to `rgba(106,156,165,0.45)`, soft focus ring
- [ ] Set corner radius: 10–14px
- [ ] Apply same treatment to Textarea

### 5.3 Select / Dropdown Component

- [ ] Trigger button styled like an input
- [ ] Dropdown menu uses slightly brighter glass surface
- [ ] Hovered option: `accent-1` wash
- [ ] Selected option: stronger wash + `text-strong`

### 5.4 Label Component

- [ ] Style labels: small, muted (`text-muted`), 11–12px, weight 450–500
- [ ] Aligned with fields; prefer 2-column layout where appropriate

### 5.5 Separator / Divider

- [ ] Override Separator to use `divider` token (very faint)
- [ ] Use sparingly — avoid "wireframe" look

---

## Feature 6: Dashboard Shell Layout

Build the primary app shell structure (sidebar + tabs + content area).

### 6.1 App Shell Container

- [ ] Create root layout with sidebar + main content area structure
- [ ] Outer container corner radius: 20–28px
- [ ] Apply 8px spacing grid system throughout

### 6.2 Sidebar Navigation

- [ ] Build sidebar with icon column (narrow mode) and icon + label (wide mode)
- [ ] Icons: small, monochrome, muted (`text-muted` default)
- [ ] Hover state: slightly brighter + faint highlight bar
- [ ] Active state: accent wash behind item + `text-strong`
- [ ] Desktop: sidebar fixed, main content scrolls
- [ ] Use lucide-react icons (already installed)

### 6.3 Top Tab Navigation

- [ ] Implement tab bar inside main content panel
- [ ] Active tab: `text-strong` + thin underline or subtle pill highlight using `accent-1` at low opacity
- [ ] Inactive tab: `text-muted`
- [ ] Avoid bright underlines — keep subtle

### 6.4 Main Content Area

- [ ] Scrollable content region
- [ ] Support 2-column form layouts where appropriate
- [ ] Consistent padding using 8px grid

---

## Feature 7: Motion & Interaction Polish

Add the "calm and slow" interaction layer.

### 7.1 Hover Transitions

- [ ] Apply 120–180ms transitions on all interactive elements
- [ ] Hover effect: brighten text slightly + soft accent wash
- [ ] Active effect: slightly stronger wash, no scale-jumps

### 7.2 Menu & Dialog Animations

- [ ] Dropdown/popover open/close: 160–220ms with fade + subtle translate
- [ ] Dialog/modal: similar timing with backdrop fade

### 7.3 Page Transitions (Optional/Deferred)

- [ ] Section transitions: 220–320ms
- [ ] Keep optional — implement if time allows

---

## Feature 8: Responsive Behavior

Adapt the dashboard across screen sizes.

### 8.1 Desktop (Default — Design-First)

- [ ] Full dashboard shell: fixed sidebar + scrollable content
- [ ] All features visible, no collapsing

### 8.2 Tablet Breakpoint

- [ ] Sidebar collapses to icon rail (no labels)
- [ ] Forms switch to 1-column layout (labels remain above fields)

### 8.3 Mobile Breakpoint

- [ ] Sidebar becomes bottom nav bar or slide-out drawer
- [ ] Tab bar becomes horizontally scrollable
- [ ] Glass cards remain but reduce blur if performance degrades
- [ ] Touch targets ≥ 40px

---

## Feature 9: Accessibility Baseline

Meet minimum accessibility standards without compromising the aesthetic.

### 9.1 Color Contrast

- [ ] Verify body text achieves ≥ 4.5:1 contrast ratio on primary reading surfaces
- [ ] Labels/hints may be lower contrast but still legible

### 9.2 Focus Management

- [ ] All focusable elements show visible accent ring on focus
- [ ] Focus ring uses `rgba(106,156,165,0.45)` token
- [ ] Tab order is logical across sidebar, tabs, and content

### 9.3 Touch & Interaction Targets

- [ ] Hit targets ≥ 40px for all interactive elements on touch devices
- [ ] Dropdowns have clear hover and selected states

---

## Feature 10: Marketing / Landing Page (Deferred)

Optional hero section with the "tilted floating panel" presentation.

### 10.1 Hero Section

- [ ] Centered title + short subtitle
- [ ] Main dashboard preview as perspective-tilted glass card
- [ ] Soft shadow under tilted card for depth

### 10.2 Flat Preview Section

- [ ] Optional second smaller flat preview below hero
- [ ] Shows actual dashboard layout

---

## Resolved Design Decisions

1. **Font choice:** **Inter** — clean, neutral, highly legible. ✅ Resolved
2. **Theme system:** Dual theme — Dark Glass Teal (primary) + Light "Warm Parchment" mode (soft creams, aged-paper tones, **oxidized copper** accent replacing teal). → Feature 1 must define tokens for both themes.
3. **Sidebar behavior:** Collapsible and expandable (default expanded on desktop). → Feature 6 needs toggle mechanism.
4. **Accent strength:** Premium/subtle — outlined/washed primary buttons, not loud filled CTAs. → Feature 5.1 uses ghost/wash approach.

---

## Suggested Implementation Order

```
Feature 1  (Design Tokens)          ← everything depends on this
    ↓
Feature 2  (Typography)             ← needed before any text renders correctly
    ↓
Feature 3  (Background/Atmosphere)  ← sets the stage
    ↓
Feature 4  (Glass Panels)           ← core visual identity
    ↓
Feature 5  (Component Theming)      ← buttons, inputs, selects, etc.
    ↓
Feature 6  (Dashboard Shell)        ← app layout structure
    ↓
Feature 7  (Motion/Interaction)     ← polish layer
    ↓
Feature 8  (Responsive)             ← adapt to screen sizes
    ↓
Feature 9  (Accessibility)          ← verification pass
    ↓
Feature 10 (Landing Page)           ← optional/deferred
```
