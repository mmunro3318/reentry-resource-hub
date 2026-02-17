# Feature Specification: shadcn/ui Component Library Setup

**Feature Branch**: `001-shadcn-ui-setup`
**Created**: 2026-02-17
**Status**: Draft
**Input**: User description: "Set up shadcn/ui in pure JavaScript mode with Button, Card, and Input components, plus a component preview page"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Use Pre-built UI Components in Development (Priority: P1)

As a developer, I want to import and use shadcn/ui components (Button, Card, Input) in my application code so that I can build interfaces quickly with accessible, consistent components without writing them from scratch.

**Why this priority**: This is the core value of the feature — without working components, nothing else matters. Every subsequent feature in the project depends on having a functioning component library.

**Independent Test**: Can be fully tested by importing a Button, Card, or Input component into any page file, rendering it, and verifying it displays correctly with proper styling. Delivers immediate development velocity.

**Acceptance Scenarios**:

1. **Given** the project has shadcn/ui initialized, **When** a developer imports `Button` from `@/components/ui/button`, **Then** the component renders as a styled, accessible button element without errors.
2. **Given** the project has shadcn/ui initialized, **When** a developer imports `Card` from `@/components/ui/card`, **Then** the Card and its sub-components (CardHeader, CardTitle, CardContent, CardFooter) render as a structured, styled card layout.
3. **Given** the project has shadcn/ui initialized, **When** a developer imports `Input` from `@/components/ui/input`, **Then** the component renders as a styled text input with proper focus states and accessibility attributes.
4. **Given** any generated component file, **When** inspecting the file extension, **Then** it is `.jsx` (never `.tsx`).

---

### User Story 2 - Class Name Utility for Styling (Priority: P1)

As a developer, I want a `cn()` utility function available at `@/lib/utils` so that I can merge and conditionally apply Tailwind CSS classes when composing or extending components.

**Why this priority**: The `cn()` utility is a dependency for all shadcn/ui components — they import it internally. Without it, no component renders.

**Independent Test**: Can be tested by importing `cn` from `@/lib/utils` and verifying it correctly merges class strings (e.g., `cn("px-4", "py-2", condition && "bg-blue-500")` returns the expected combined string).

**Acceptance Scenarios**:

1. **Given** the utility file exists at `lib/utils.js`, **When** a component or page imports `cn` from `@/lib/utils`, **Then** the import resolves without errors.
2. **Given** the `cn()` function, **When** called with multiple class strings including conflicting Tailwind classes, **Then** it returns a merged string where later classes override earlier conflicting ones (via `tailwind-merge` behavior).

---

### User Story 3 - Component Preview Page (Priority: P2)

As a developer, I want a dedicated preview page that displays all installed components and their variants in an organized layout so that I can quickly review component appearance and behavior during development.

**Why this priority**: The preview page accelerates iteration by providing a single view of all available components. It is valuable but not a blocker for using components in the app.

**Independent Test**: Can be tested by navigating to the preview page route in the browser and verifying that all three components (Button, Card, Input) are visible with their variants displayed in an organized, labeled layout.

**Acceptance Scenarios**:

1. **Given** the dev server is running, **When** a developer navigates to the preview page route, **Then** the page loads and displays all installed components grouped by type.
2. **Given** the preview page is loaded, **When** viewing the Button section, **Then** all Button variants (default, destructive, outline, secondary, ghost, link) and sizes (default, sm, lg, icon) are displayed with labels.
3. **Given** the preview page is loaded, **When** viewing the Card section, **Then** a sample Card is displayed showing CardHeader, CardTitle, CardDescription, CardContent, and CardFooter sub-components.
4. **Given** the preview page is loaded, **When** viewing the Input section, **Then** Input variants are displayed including default, disabled, and with-label states.

---

### Edge Cases

- What happens if a developer tries to import a component that hasn't been generated yet? The import fails with a standard module-not-found error — no special handling needed.
- What happens if Tailwind CSS is not properly configured? Components render without styling. The configuration must ensure Tailwind processes the `components/ui/` directory.
- What happens if conflicting CSS class names are passed to `cn()`? The `tailwind-merge` library resolves conflicts by giving precedence to later arguments.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Project MUST have a `components.json` configuration file with `"tsx": false` to ensure all generated components use `.jsx` file extensions.
- **FR-002**: A `cn()` class-name merging utility MUST be available at the `@/lib/utils` import path.
- **FR-003**: Button component MUST be available at `@/components/ui/button` with standard variants (default, destructive, outline, secondary, ghost, link) and sizes (default, sm, lg, icon).
- **FR-004**: Card component MUST be available at `@/components/ui/card` with sub-components: CardHeader, CardTitle, CardDescription, CardContent, CardFooter.
- **FR-005**: Input component MUST be available at `@/components/ui/input` with standard states (default, focused, disabled).
- **FR-006**: A component preview page MUST exist that displays all installed components and their variants in a labeled, organized layout.
- **FR-007**: All component files MUST use the `.jsx` extension — no `.tsx` files may exist in the project.
- **FR-008**: The development server (`npm run dev`) MUST start and run without errors after setup is complete.

### Key Entities

- **UI Component**: A reusable, styled interface element (Button, Card, Input) generated by shadcn/ui into the project's `components/ui/` directory as `.jsx` files.
- **Component Configuration**: The `components.json` file that controls shadcn/ui generation behavior, including file extension, style system, path aliases, and base color.
- **Class Utility**: The `cn()` function that merges CSS class names with Tailwind-aware conflict resolution.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All three components (Button, Card, Input) render correctly in the browser without console errors.
- **SC-002**: The development server starts successfully on the first attempt after setup.
- **SC-003**: Zero `.tsx` files exist anywhere in the project directory.
- **SC-004**: The preview page displays all component variants in under 2 seconds of page load.
- **SC-005**: A developer can import and use any of the three components in a new page file with a single import statement and have it render correctly.

## Assumptions

- The project already has Next.js and Tailwind CSS installed and configured.
- The `@/` path alias is configured in `jsconfig.json` to resolve to the project root.
- shadcn/ui's JS mode (`"tsx": false`) generates fully functional `.jsx` components without requiring any TypeScript tooling.
- The preview page route will be accessible only during development and is not a production-facing page.

## Out of Scope

- Building any app-specific components or pages beyond the preview page
- Database setup or modifications
- API routes
- Modifying any files outside the component library, CSS, and preview page
- Adding additional shadcn/ui components beyond Button, Card, and Input
- Custom theming or color palette changes beyond shadcn/ui defaults
