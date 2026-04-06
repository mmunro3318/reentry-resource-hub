# Feature Specification: Theme-Aware Logo & Favicon

**Feature Branch**: `006-theme-logo`
**Created**: 2026-02-21
**Status**: Draft
**Input**: User description: "Add a logo/icon component to the web page, which changes the logo image depending on the page's theme. Includes dark-logo.png, light-logo.png, and yass-logo.png. Logo displays in the top left of the page at the top of the nav bar. Stretch: logo collapses to just the beaker icon when the nav bar collapses. Also want a beaker favicon in the browser tab."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Theme-Aware Logo Display (Priority: P1)

As a user visiting the app, I see the "Re-Agents" logo in the top-left corner of the sidebar, and the logo automatically matches the current page theme (dark, light, or "yass" theme).

**Why this priority**: The logo is the primary brand element and the most visible part of the feature. Without theme-matching, the logo could be invisible or clash with the page background.

**Independent Test**: Can be fully tested by switching themes and verifying the correct logo variant appears each time. Delivers brand identity value immediately.

**Acceptance Scenarios**:

1. **Given** the page is set to dark theme, **When** the page loads, **Then** the dark-logo variant (cyan/teal beaker) is displayed in the sidebar.
2. **Given** the page is set to light theme, **When** the page loads, **Then** the light-logo variant (brown/sepia beaker) is displayed in the sidebar.
3. **Given** the page is set to "yass" theme, **When** the page loads, **Then** the yass-logo variant (neon pink/purple beaker) is displayed in the sidebar.
4. **Given** the user switches themes while on the page, **When** the theme changes, **Then** the logo updates immediately without a page reload.

---

### User Story 2 - Browser Tab Favicon (Priority: P2)

As a user with multiple browser tabs open, I see a small beaker icon in the browser tab so I can quickly identify the Re-Agents app among other tabs.

**Why this priority**: Favicons improve app professionalism and tab discoverability. This is a one-time setup with lasting value, but is secondary to the main logo display.

**Independent Test**: Can be tested by opening the app in a browser and checking that the tab displays a beaker icon. Verifiable across multiple browsers.

**Acceptance Scenarios**:

1. **Given** a user opens the app in any modern browser, **When** the page loads, **Then** a beaker icon appears in the browser tab.
2. **Given** the user bookmarks the app, **When** viewing bookmarks, **Then** the beaker favicon is displayed alongside the bookmark entry.

---

### User Story 3 - Collapsed Nav Logo (Priority: P3 — Stretch)

As a user on a smaller screen or with a collapsed sidebar, I see just the beaker icon (without the "Re-Agents" text) so the logo fits the reduced sidebar width gracefully.

**Why this priority**: This is a stretch goal that enhances responsive design. The full logo and favicon deliver the core value; collapsed behavior is a polish feature.

**Independent Test**: Can be tested by resizing the browser or triggering nav collapse and verifying only the beaker icon is shown.

**Acceptance Scenarios**:

1. **Given** the sidebar is in its collapsed/narrow state, **When** the user views the sidebar, **Then** only the beaker icon portion of the logo is displayed (no text).
2. **Given** the sidebar transitions from expanded to collapsed, **When** the collapse animation completes, **Then** the logo smoothly transitions from full logo to icon-only.
3. **Given** the sidebar is collapsed and the user switches themes, **When** the theme changes, **Then** the icon-only logo updates to match the new theme.

---

### Edge Cases

- What happens if a logo image file fails to load? A text fallback ("Re-Agents") should be displayed.
- What happens on extremely narrow viewports (< 320px)? The icon-only version should still be visible and not overflow.
- What happens if the user's browser does not support modern image formats? All logos are PNG, which has universal browser support — no issue expected.
- What happens during theme transitions? The logo swap should not cause layout shift or flickering.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display the correct logo variant based on the active theme (dark, light, or yass).
- **FR-002**: System MUST position the logo at the top of the sidebar.
- **FR-003**: System MUST update the displayed logo immediately when the user changes the theme, without requiring a page reload.
- **FR-004**: System MUST display a beaker favicon in the browser tab.
- **FR-005**: System MUST normalize all three logo images to consistent dimensions so they occupy the same space regardless of which variant is active.
- **FR-006**: System MUST display a text fallback ("Re-Agents") if the logo image fails to load.
- **FR-007**: (Stretch) System SHOULD show only the beaker icon (no text) when the sidebar is in a collapsed state.
- **FR-008**: (Stretch) System SHOULD animate the transition between full logo and icon-only logo smoothly during nav collapse/expand.
- **FR-009**: System MUST preserve the transparent background of each logo image (no added background color behind the logo).
- **FR-010**: System MUST make the logo clickable, navigating the user to the home/dashboard page.

### Key Entities

- **Logo Variant**: A themed version of the brand logo (one per theme). Each has a full version (beaker + text) and an icon-only version (beaker only).
- **Theme**: The active visual theme of the application (dark, light, or yass). Determines which logo variant is displayed.
- **Favicon**: A small icon derived from the beaker portion of the logo, displayed in the browser tab.

## Assumptions

- The three provided PNG images (`dark-logo.png`, `light-logo.png`, `yass-logo.png`) are the final logo assets. Each contains both the beaker icon and "Re-Agents" text in a single image.
- For the icon-only collapsed variant (stretch), cropped versions of each logo showing just the beaker will be created from the existing images during development.
- The favicon will be a single static icon (not theme-switching) derived from the yass theme variant (neon pink/purple beaker). A theme-switching favicon is not required for MVP.
- The app already has a theme-switching mechanism in place (dark/light/yass themes with a toggle). The logo component hooks into the existing theme context.
- The sidebar already exists in the app (`app-sidebar.jsx`). The logo component slots into the existing sidebar and does not define the sidebar's structure.
- Image normalization (sizing/cropping) will be done as part of development — source images may have slightly different dimensions or padding.

## Clarifications

### Session 2026-02-21

- Q: Does a sidebar component currently exist, or does this feature need to create one? → A: Sidebar already exists (`app-sidebar.jsx`) — logo just slots into it.
- Q: Should clicking the logo navigate the user somewhere? → A: Yes, clicking the logo navigates to the home/dashboard page.
- Q: Which logo variant should the favicon be derived from? → A: Yass theme variant (neon pink/purple beaker) — chromatic and eye-catching.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Logo correctly reflects the active theme 100% of the time across all three themes (dark, light, yass).
- **SC-002**: Logo swap on theme change completes with no visible layout shift or content flash.
- **SC-003**: Favicon is visible in the browser tab across Chrome, Firefox, Edge, and Safari.
- **SC-004**: Logo images all render at the same visual size regardless of which theme is active.
- **SC-005**: (Stretch) Collapsed sidebar displays icon-only logo that fits within the collapsed sidebar width without overflow.
