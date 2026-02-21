# Research: Sidebar Navigation

**Feature Branch**: `004-sidebar-nav`
**Date**: 2026-02-20

## R-001: shadcn/ui Sidebar Component

**Decision**: Use shadcn/ui's built-in `Sidebar` component with `collapsible="icon"` prop.

**Rationale**: shadcn/ui provides a complete sidebar system with icon-collapse mode built in. Components include `Sidebar`, `SidebarProvider`, `SidebarContent`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton`, `SidebarFooter`, and `SidebarTrigger`. The `collapsible="icon"` prop enables exactly the behavior specified — narrow to icons only, hiding text labels via `group-data-[collapsible=icon]:hidden` CSS class.

**Alternatives considered**:
- Custom sidebar from scratch — rejected; shadcn already provides the exact pattern, and the project convention is to use shadcn for all UI primitives.
- Radix NavigationMenu — rejected; designed for horizontal nav bars, not vertical sidebars.

## R-002: CSS Variable Integration

**Decision**: No new CSS variables needed.

**Rationale**: `globals.css` already defines complete `--sidebar-*` variable sets for all three themes (dark/`:root`, light/`[data-theme="light"]`, yass/`[data-theme="yass"]`). Variables include: `--sidebar`, `--sidebar-foreground`, `--sidebar-primary`, `--sidebar-primary-foreground`, `--sidebar-accent`, `--sidebar-accent-foreground`, `--sidebar-border`, `--sidebar-ring`. The `@theme inline` block already maps these to Tailwind color utilities.

## R-003: Toggle Button Placement

**Decision**: Place a custom toggle in `SidebarFooter` using `useSidebar()` hook.

**Rationale**: The spec requires a single toggle button at the bottom in both states. shadcn's `SidebarTrigger` can be placed anywhere; using `SidebarFooter` satisfies bottom placement. A chevron icon (from lucide-react) will indicate expand/collapse direction.

## R-004: Push Layout

**Decision**: Use `SidebarProvider`'s built-in flex layout.

**Rationale**: `SidebarProvider` creates a flex container. Sidebar and main content sit side-by-side. Collapsing the sidebar automatically expands the main content area — no custom CSS needed for the push behavior.

## R-005: Navigation Items

**Decision**: Static array of 5 items with lucide-react icons.

**Rationale**: Nav items are static display for the preview page. Using a data array keeps the component lean and under the 70-line function limit.

| Section | Icon (lucide-react) | Semantic match |
|---------|-------------------|----------------|
| Resources | `Package` | Resource catalog |
| Inbox | `Inbox` | Pending resources inbox |
| Clients | `Users` | Client profiles |
| Referrals | `ArrowRightLeft` | Client-resource referrals |
| Settings | `Settings` | App configuration |
