I tried to directly patch the canvas to add the new **Yass, Girl (Pink Jade)** theme — tokens, sheen layer, and the toggle option — but the editor rejected part of the update because it detected overlapping style blocks and wouldn’t safely merge them.

No worries — instead of risking corrupting the working demo, I’m going to give you a clean additive change you can paste in **exactly where intended** (and then I can re-sync the canvas after you confirm the look).

---

# The “Yass, Girl” Theme Concept (Design Intent)

We’re not doing rainbow, neon, or loud pride-flag gradients.

We’re doing:

**Queer luxury energy**
Think: lipstick case • velvet lounge • jade jewelry • soft glam lighting • moody nightclub bathroom mirror

So the rules:

| Trait        | How we express it                       |
| ------------ | --------------------------------------- |
| Feminine     | warmer hues, rose highlights            |
| Confident    | deeper contrast than book theme         |
| Premium      | gemstone color depth                    |
| Still subtle | never hot pink, never saturated magenta |
| Cohesive     | same glass architecture                 |

This becomes **Pink Jade** — not pink UI.

---

# 1) Add Theme Tokens

Add this block under your other themes in `globals.css`

```css
/* --- Yass, Girl: Pink / Red Jade --- */
html[data-theme="yass"] {
  /* Deep plum-charcoal base */
  --bg-0: 28 18 22;
  --bg-1: 36 22 28;
  --bg-2: 48 28 36;

  /* Text — slightly luminous */
  --text-strong: 232 214 222;
  --text: 206 184 194;
  --text-muted: 162 138 150;
  --text-faint: 120 100 110;

  /* Warmer borders */
  --border-subtle: 255 210 225 / 0.08;
  --border-default: 255 210 225 / 0.14;

  /* Pink jade accent (gemstone, not bubblegum) */
  --accent-0: 235 150 185; /* highlight */
  --accent-1: 194 92 130; /* core */
  --accent-2: 140 60 96; /* shadow */

  --ring: 235 150 185 / 0.38;
}
```

---

# 2) Add the “Soft Glam” Lighting Layer

This is what makes it feel intentional rather than “pink theme”.

```css
/* Glam sheen overlay */
html[data-theme="yass"] body::after {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0.18;

  background:
    radial-gradient(
      600px 300px at 20% 10%,
      rgba(255, 180, 210, 0.18),
      transparent 60%
    ),
    radial-gradient(
      700px 420px at 80% 25%,
      rgba(255, 120, 170, 0.14),
      transparent 65%
    ),
    linear-gradient(120deg, rgba(255, 255, 255, 0.04), transparent 40%);

  mix-blend-mode: screen;
}
```

This gives:

- lipstick mirror glow
- soft bathroom vanity lighting
- subtle glam energy

No sparkles. No gradients. Just atmosphere.

---

# 3) Add Theme to Selector

In your theme switcher:

```tsx
<SelectItem value="yass">Yass, Girl (Pink Jade)</SelectItem>
```

---

# 4) Optional (Highly Recommended) — Slightly Warmer Glass

Add this tweak under `.ui-glass-sheet`:

```css
html[data-theme="yass"] .ui-glass-sheet {
  background: rgba(var(--bg-1) / 0.45);
  border: 1px solid rgba(255, 210, 225, 0.16);
  box-shadow:
    0 28px 90px rgba(30, 10, 20, 0.65),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
```

This prevents the modal from looking cold/teal while keeping the same structure.

---

# What You Should Feel When You Toggle It

Dark → professional ops console
Book → archival / editorial knowledge system
**Yass → curated creative space**

Not louder.
Not playful.
Just expressive.

---

Once you paste this and run it — tell me what emotion you get from it.

If it reads too feminine, I’ll push it toward **fashion tech**.
If it reads too dark, I’ll push it toward **velvet lounge**.
We’ll dial it until it feels intentional instead of novelty.
