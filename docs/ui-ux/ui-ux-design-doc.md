# UX/UI Design Doc — Dark Glass Teal Dashboard

## 1) Design goals

**Primary vibe:** “Premium dark ops console” — quiet, confident, modern.
**Keywords:** glassmorphism (subtle), charcoal/blue-green blacks, misty teal accents, thin typography, soft shadows, calm spacing.

**What must stay true to the reference**

- Dark, desaturated background with **vignette + gradient**
- Content sits in **glass panels** with faint borders
- **Teal/mist accents** for interactive states (select dropdown, primary action)
- **Low-contrast typography** (no pure white except rare highlights)
- UI feels **architected** (tabs, left sidebar, consistent grids)
- Hero can use a **tilted/perspective “floating panel”** presentation (marketing header or landing)

---

## 2) Color system

### Core palette (approx. sampled from the image)

These are intentionally muted.

**Neutrals (blue-green charcoal)**

- `bg-0` (deep): `#131A1D` (very dark charcoal-teal)
- `bg-1` (base): `#1B2326`
- `bg-2` (surface): `#202A2E`
- `bg-3` (raised): `#243036`

**Text**

- `text-strong`: `#C3C7CA` (soft light gray, used for headings)
- `text`: `#AAB2B6` (body)
- `text-muted`: `#7F8A90` (labels, hints, secondary)
- `text-faint`: `#5E6A71` (disabled / tertiary)

**Borders / dividers**

- `border-subtle`: `rgba(255,255,255,0.06)`
- `border-default`: `rgba(255,255,255,0.10)`
- `divider`: `rgba(255,255,255,0.05)`

**Accent (mist teal family)**

- `accent-0` (mist): `#A5BCC0`
- `accent-1` (teal): `#6A9CA5`
- `accent-2` (deep teal): `#65939C`
- `accent-3` (slate teal): `#94AAAD`

**State colors**

- Focus ring: `rgba(106,156,165,0.45)` (accent-1 @ ~45%)
- Hover tint on dark surfaces: `rgba(165,188,192,0.06)`
- Active/selected surface: `rgba(106,156,165,0.18)`

### Usage rules

- **Never use pure white** for large text blocks. Reserve `#FFFFFF` only for tiny highlights/icons if needed.
- Accent is used as a **wash**, not neon: backgrounds, selected items, small CTAs.
- Borders are **barely-there**: you should “feel” structure more than “see” lines.

---

## 3) Background & atmosphere

### Background recipe

- Base: `bg-0` → `bg-1` **vertical gradient**
- Add **vignette** (darkening edges) to draw focus to center panels
- Optional: subtle **noise texture** (2–4% opacity) to prevent banding

### Secondary geometric layer (seen in lower half)

- Large **faceted polygons** in muted teal tones (use `accent-1/2` mixed with bg)
- Keep it abstract and low-contrast; it’s a stage, not content.

**Implementation note (Tailwind / CSS):**

- Use a `::before` overlay for vignette and another for noise.
- Keep everything behind content at `pointer-events: none`.

---

## 4) Typography

### Typeface direction (match the vibe)

- Sans serif, clean, modern, slightly technical.
- Good matches: **Inter**, **Manrope**, **IBM Plex Sans**, **Sora** (pick one and stick to it).

### Scale & weights

- Page title: 24–32px, **500–600**, `text-strong`
- Section titles: 14–16px, **500**
- Body: 12–14px, **400–450**
- Labels: 11–12px, **450–500**, `text-muted`, slightly tracked (optional)

### Typography rules

- Prefer **short lines**, lots of breathing room.
- Use muted contrast by default; reserve `text-strong` for hierarchy.
- Avoid heavy bold blocks; the UI should feel light and “calm”.

---

## 5) Layout & spacing

### Grid and rhythm

- 8px spacing system (Tailwind defaults map well)
- Panels align to a simple grid; avoid irregular offsets.

### Primary shell architecture (matches reference)

**Left sidebar** + **top tabs** + **main form/content area**

- Sidebar: icon rail + stacked nav items
- Main: tab bar near top (e.g., “Support”, “Contact”, etc.)
- Content: form layout with 2-column fields where possible, then a message textarea + FAQ area
- Bottom: sticky/footer nav in some views (reference shows a bottom nav bar)

### Corner radius & softness

- Outer page/hero container: 20–28px (2xl+)
- Cards/panels: 16–20px
- Inputs/buttons: 10–14px
  Everything is **rounded**, but not bubbly.

---

## 6) Elevation, glass, and shadows

### Glass panel spec (key look)

A panel should feel like “smoked glass”:

- Background: `rgba(27,35,38,0.55)` (bg-1 with alpha)
- Blur: `backdrop-filter: blur(10px)` (8–14px range)
- Border: `border-default`
- Shadow: soft, wide, low-opacity

**Shadow recipe**

- `0 16px 50px rgba(0,0,0,0.55)`
- plus a subtle inner highlight: `inset 0 1px 0 rgba(255,255,255,0.04)`

### Depth hierarchy

1. Background
2. Main glass card
3. Inner sections (slightly darker surface)
4. Hover/selected overlays (accent wash)

---

## 7) Components

Below are the components implied by the reference, with behavior rules.

### 7.1 Sidebar (Nav)

**Structure**

- Very narrow icon column or a wider sidebar with icons + labels.
- Icons are small, monochrome, muted.

**States**

- Default: `text-muted`
- Hover: slightly brighter + faint highlight bar
- Active: accent wash behind item + `text-strong`

### 7.2 Tabs (Top navigation inside panel)

- Thin underline or subtle pill highlight.
- Active tab text: `text-strong`
- Inactive: `text-muted`
- Indicator: `accent-1` at low opacity (avoid bright underlines)

### 7.3 Card / Panel

- Use the Glass spec above.
- Header area: minimal; don’t over-decorate.

### 7.4 Form fields

**Inputs**

- Background: `rgba(19,26,29,0.35)` (bg-0 with alpha)
- Border: `rgba(255,255,255,0.08)`
- Text: `text`
- Placeholder: `text-faint`

**Focus**

- Border shifts toward accent: `rgba(106,156,165,0.45)`
- Soft focus ring (not thick)

**Layout**

- Prefer aligned label + field; labels small and muted.
- Use 2-col rows when it makes sense.

### 7.5 Select / Dropdown (very visible in reference)

- Trigger button looks like an input.
- Dropdown menu uses a **slightly brighter glass** surface.
- Hovered option: `accent-1` wash
- Selected option: stronger wash + `text-strong`

### 7.6 Primary button

- Background: `accent-1` but **desaturated** (or use accent wash + border)
- Text: near-dark (or `bg-0`) if the button is light enough; otherwise `text-strong`
- Hover: slightly brighter (`accent-0` wash) + subtle lift

**Important:** This UI avoids loud CTAs. Keep it refined.

### 7.7 Secondary button / Ghost

- Border only + faint hover wash.
- Used for low-priority actions.

### 7.8 Divider lines

- Use `divider` (very faint).
- Overuse will make it look “wireframed.” Keep dividers sparse.

### 7.9 “FAQ” / Secondary content section

- Looks like text blocks within the same panel.
- Use `text-muted` headings + body text.

---

## 8) Motion & interaction

### Motion principles

- Calm and slow. No bouncy spring by default.
- Use short fades + subtle translate for menus and dialogs.

### Recommended timings

- Hover transitions: 120–180ms
- Menu open/close: 160–220ms
- Page/section transitions: 220–320ms (optional)

### Interaction cues

- Hover: brighten text slightly + soft accent wash
- Active: slightly stronger wash, not scale-jumps

---

## 9) Responsive behavior

### Desktop-first structure

- Full dashboard shell visible
- Sidebar stays fixed; main content scrolls

### Tablet

- Sidebar collapses to icon rail
- Form becomes 1-column (labels remain)

### Mobile

- Sidebar becomes bottom nav or drawer
- Tabs become horizontal scroll
- Keep glass cards; reduce blur if performance issues

---

## 10) shadcn-ui + Tailwind mapping (recommended)

### shadcn components to use

- `Sidebar` pattern (or your own) + `NavigationMenu`
- `Tabs`
- `Card`
- `Input`, `Textarea`, `Label`
- `Select`
- `Button`
- `Separator` (with custom opacity)
- `DropdownMenu` / `Popover` for menus

### CSS variables strategy (so you can theme once)

Create a “Dark Glass Teal” theme by mapping:

- `--background` → `bg-0`
- `--card` → glass surface (alpha)
- `--popover` → slightly stronger surface
- `--border` → subtle white alpha
- `--primary` → `accent-1`
- `--ring` → focus ring accent alpha
- `--foreground` → `text`

**Rule:** drive everything through tokens/vars; no ad-hoc colors in components.

---

## 11) Page composition pattern (like the reference image)

### Marketing hero variant (tilted floating panel)

- Centered title + short subtitle above
- Main dashboard preview as a **perspective-tilted glass card**
- Use a soft shadow under the tilted card for depth
- Optional: second smaller “flat” preview below to show real layout

### Product view variant (actual dashboard)

- Flat, no tilt
- Same shell: sidebar + tabs + content

---

## 12) Accessibility minimums (without ruining the look)

- Body text contrast: aim for at least ~4.5:1 on key reading areas (you can keep labels lower)
- Focus states must be visible (accent ring)
- Hit targets ≥ 40px for touch
- Dropdown/options must have clear hover/selected state (accent wash + text shift)

---

## 13) “Do / Don’t” guardrails

**Do**

- Use soft borders and lots of negative space
- Keep accent subtle and desaturated
- Keep typography light and calm
- Use blur sparingly but consistently

**Don’t**

- Don’t use neon cyan
- Don’t use thick outlines/dividers everywhere
- Don’t crank shadows too sharp
- Don’t mix many accent colors—stay in the mist teal family

---

## 14) Resolved design decisions

1. **Font choice**: **Inter** — clean, neutral, highly legible. Disappears into the UI.
2. **Theme system**: Dual theme.
   - **Dark:** "Dark Glass Teal" — the primary theme described in this doc.
   - **Light:** "Warm Parchment" — soft creams and aged-paper tones (not bland white). Accent shifts from mist teal to **burnt/oxidized copper** (`#A0715A` family). Maintains color richness — no washed-out look.
3. **Dashboard shell**: Sidebar is **collapsible and expandable** on desktop (default expanded, user can toggle).
4. **Accent strength**: **Premium/subtle** — primary buttons are mostly outlined/washed, not loud filled CTAs.

### Light theme palette direction (Warm Parchment + Oxidized Copper)

These values are approximate — to be refined during token implementation:

- `bg-0` (deep cream): `#F5F0E8`
- `bg-1` (base): `#EDE7DB`
- `bg-2` (surface): `#E5DFD3`
- `bg-3` (raised): `#DDD6C8`
- `text-strong`: `#2C2520`
- `text`: `#4A4035`
- `text-muted`: `#7A6F62`
- `text-faint`: `#A89E90`
- `accent-0` (warm copper): `#C4967A`
- `accent-1` (oxidized copper): `#A0715A`
- `accent-2` (deep copper): `#8B6150`
- `accent-3` (muted copper): `#B89080`
- Borders: `rgba(0,0,0,0.08)` range
- Glass surface: `rgba(237,231,219,0.65)`
