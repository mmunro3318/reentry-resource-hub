# Research: Theme-Aware Logo & Favicon

**Feature**: 006-theme-logo | **Date**: 2026-02-21

## R1: Theme Detection in Logo Component

**Decision**: Read the active theme from the `data-theme` attribute on `document.documentElement`, observed via a `MutationObserver` or by reading the attribute in a `useEffect` that re-runs on theme changes.

**Rationale**: The app's theme system sets `data-theme` on `<html>` via `document.documentElement.setAttribute("data-theme", theme)` in `PreviewShell.js`. There is no shared React context or provider for theme state outside of PreviewShell. Rather than refactoring the theme system, the logo component can observe the DOM attribute directly, making it work anywhere the theme is applied — whether inside PreviewShell or a future app-wide theme provider.

**Alternatives considered**:
- *Lift theme state to React context*: Clean but out-of-scope for this feature. Would require refactoring PreviewShell and creating a new ThemeProvider. Better suited as a separate task.
- *Pass theme as a prop from PreviewShell*: Would couple the logo to PreviewShell's component tree and not work when the sidebar is rendered outside PreviewShell.

## R2: Sidebar Collapse Detection for Icon-Only Mode (Stretch)

**Decision**: Use the `useSidebar()` hook from shadcn/ui's sidebar component to read collapse state (`state === "collapsed"`).

**Rationale**: The sidebar already uses `collapsible="icon"` mode and the `useSidebar()` hook is already imported in `app-sidebar.jsx`. The hook exposes `state` ("expanded" | "collapsed") which directly maps to the logo's full vs icon-only display.

**Alternatives considered**:
- *CSS-only approach via sidebar width media queries*: Fragile — collapse is user-triggered, not viewport-based. The `useSidebar()` hook is the authoritative source.
- *Observe sidebar DOM width*: Overly complex when the hook already provides the state.

## R3: Image Asset Strategy

**Decision**: Delegate all image processing to Antigravity's built-in image generation feature during implementation. Source PNGs (~7.5MB each) will be used as inputs to generate:
1. Optimized full logos (beaker + text) at consistent dimensions, targeting <100KB each
2. Beaker-only icon crops for collapsed sidebar (stretch), targeting ~50KB each
3. Favicon in `.ico` and `.png` formats (32x32, 16x16) from the yass beaker

**Rationale**: The source images are far too large for web use (~7.5MB). They have transparent backgrounds (confirmed visually). Antigravity can handle resizing, cropping, and format conversion natively without needing build-time image processing scripts or external tools like `sharp`.

**Alternatives considered**:
- *Manual crop/resize with sharp or ImageMagick CLI*: Works but adds a build dependency. Since Antigravity can do this natively, it's unnecessary.
- *Next.js Image component with automatic optimization*: Helps with serving but doesn't solve the source size problem or the beaker-only crop need.

## R4: Favicon Placement in Next.js App Router

**Decision**: Place `favicon.ico` and `icon.png` in `app/src/app/` (the app directory root). Next.js App Router automatically serves files named `favicon.ico`, `icon.png`, or `apple-icon.png` from the app directory as favicon/metadata without any config in `layout.js`.

**Rationale**: Next.js App Router convention — file-based metadata. Placing `favicon.ico` in the app directory root is the simplest approach and requires zero code changes to `layout.js`.

**Alternatives considered**:
- *Metadata export in layout.js with icons config*: Works but adds code when the file convention achieves the same result with zero code.
- *Place in public/ directory*: Works for basic favicon but doesn't integrate with Next.js metadata system (no automatic `<link>` generation for apple-touch-icon etc.).

## R5: Logo Component Architecture

**Decision**: Create a single `logo.jsx` component that:
1. Maintains a `theme` state synced to `document.documentElement.getAttribute("data-theme")`
2. Maps theme → image path (`/images/logo-{theme}.png`)
3. Accepts a `collapsed` prop (or reads sidebar state) to switch between full and icon-only images
4. Wraps the image in a Next.js `<Link href="/">` for home navigation
5. Includes an `onError` handler to show "Re-Agents" text fallback

**Rationale**: Single component, single responsibility. The theme-to-image mapping is a simple object lookup. The component stays well under the 70-line limit (Constitution V).

**Alternatives considered**:
- *Three separate image tags with CSS visibility toggling*: Preloads all images (wasteful at ~300KB total) and adds DOM complexity.
- *CSS background-image approach*: Loses alt text, error handling, and Next.js Image optimization.
