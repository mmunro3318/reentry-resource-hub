# Data Model: Theme-Aware Logo & Favicon

**Feature**: 006-theme-logo | **Date**: 2026-02-21

## Overview

This feature has no database entities or persistent data. All data is static (image files) and runtime state (current theme read from DOM).

## Runtime Entities

### ThemeLogo (component state)

| Field | Type | Description |
|-------|------|-------------|
| theme | `"dark" \| "light" \| "yass"` | Active theme, read from `data-theme` attribute on `<html>` |
| collapsed | `boolean` | Whether the sidebar is in collapsed state (from `useSidebar()`) |
| imageError | `boolean` | Whether the current logo image failed to load (triggers text fallback) |

### Image Asset Mapping

| Theme | Full Logo Path | Icon-Only Path (Stretch) |
|-------|---------------|-------------------------|
| dark | `/images/logo-dark.png` | `/images/icon-dark.png` |
| light | `/images/logo-light.png` | `/images/icon-light.png` |
| yass | `/images/logo-yass.png` | `/images/icon-yass.png` |

### Favicon Assets

| File | Size | Source |
|------|------|--------|
| `favicon.ico` | 32x32 + 16x16 | Cropped beaker from yass-logo.png |
| `icon.png` | 32x32 | Cropped beaker from yass-logo.png |

## State Transitions

```
Theme change detected (MutationObserver on data-theme)
  → theme state updates
  → image src changes to matching variant
  → if image fails to load → imageError = true → text fallback shown

Sidebar collapse toggled (useSidebar hook)
  → collapsed state updates
  → image switches between full logo and icon-only (stretch)
```

## Validation Rules

- Theme value must be one of: `"dark"`, `"light"`, `"yass"`. Fallback to `"dark"` if unrecognized.
- Image dimensions must be normalized across all three full logo variants (same width/height).
- Icon-only variants must be square aspect ratio for consistent collapsed sidebar display.
