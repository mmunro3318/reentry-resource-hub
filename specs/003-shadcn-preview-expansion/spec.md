# Feature Specification: shadcn/ui Preview Component Expansion

**Feature Branch**: `003-shadcn-preview-expansion`
**Created**: 2026-02-20
**Status**: Draft
**Input**: User description: "Expand the `/preview` sampler page with 12 additional shadcn/ui components that the Reentry Resource Hub will consume across Phases 2–4."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Browse Tier 1 Components for Phase 2 Readiness (Priority: P1)

A developer building Phase 2 (Core CRUD + Search/Filter) opens the `/preview` page to verify that all essential UI primitives — Badge, Select, Checkbox, Dialog, Table, Textarea, and Label — are installed, themed correctly, and render realistic reentry-domain content across all three palettes (Dark Glass Teal, Warm Parchment, Yass Girl).

**Why this priority**: These 7 components are blockers for Phase 2 development. Without them installed and verified, no CRUD UI, search filtering, or data display work can begin.

**Independent Test**: Can be fully tested by loading `/preview`, scrolling through each Tier 1 section, and switching palettes via the existing theme toggle. Each component should display reentry-themed placeholder data and respond to palette changes instantly.

**Acceptance Scenarios**:

1. **Given** the preview page is loaded with the default Dark Glass Teal theme, **When** the user scrolls to the Badge section, **Then** they see status badges (Active, Needs Review, Archived), category tags (Housing, Employment, Legal Aid), and link health indicators (green, yellow, red) all styled with the current palette's color tokens.
2. **Given** the preview page displays the Select section, **When** the user clicks the location dropdown, **Then** a list of realistic location options appears and the selected value updates visually.
3. **Given** the preview page displays the Checkbox section, **When** the user toggles individual and grouped checkboxes, **Then** the checked/unchecked state updates correctly and the grouped checkboxes show 3–4 category filter items.
4. **Given** the preview page displays the Dialog section, **When** the user clicks the trigger button, **Then** a modal opens with realistic content (e.g., a delete confirmation for an archived resource) and can be dismissed.
5. **Given** the preview page displays the Table section, **When** the user views the data table, **Then** they see 4–5 rows of reentry-themed data across 4 columns (e.g., Resource Name, Category, Status, Last Verified).
6. **Given** the preview page displays the Textarea section, **When** the user views the textareas, **Then** they see a default editable textarea and a disabled textarea, both with realistic placeholder text.
7. **Given** the preview page displays the Label section, **When** the user views the form layout, **Then** labels are paired with Input and Checkbox components in a realistic form arrangement.

---

### User Story 2 - Browse Tier 2 Components for Phases 3–4 Readiness (Priority: P2)

A developer building Phase 3 (Inbox) or Phase 4 (Client Module) opens the `/preview` page to verify that Tabs, Tooltip, Toast (Sonner), Skeleton, and Dropdown Menu components are installed, functional, and themed across all three palettes.

**Why this priority**: These 5 components support later phases. They're not blocking immediate work but should be verified early to prevent surprises during Phases 3–4 development.

**Independent Test**: Can be tested by loading `/preview`, navigating to the Tier 2 sections, and interacting with each component — switching tabs, hovering tooltips, triggering toasts, observing skeleton placeholders, and opening dropdown menus.

**Acceptance Scenarios**:

1. **Given** the preview page displays the Tabs section, **When** the user clicks between tab labels (e.g., "Details", "Referrals", "History"), **Then** the corresponding tab content panel switches visibly.
2. **Given** the preview page displays the Tooltip section, **When** the user hovers over an info icon, **Then** a tooltip appears with explanatory text (e.g., link health meaning).
3. **Given** the preview page displays the Toast section, **When** the user clicks the success toast trigger button, **Then** a success toast notification appears briefly. **When** the user clicks the error toast trigger button, **Then** an error toast notification appears.
4. **Given** the preview page displays the Skeleton section, **When** the user views the skeleton placeholders, **Then** they see a card-shaped skeleton and table-row skeletons that animate as loading indicators.
5. **Given** the preview page displays the Dropdown Menu section, **When** the user clicks the trigger button, **Then** a menu appears with action items (e.g., Edit, Archive, Delete) that can be individually hovered and clicked.

---

### User Story 3 - Verify Theme Consistency Across All Palettes (Priority: P1)

A developer switches between the three palettes (Dark Glass Teal, Warm Parchment, Yass Girl) and verifies every new component adapts its colors, borders, shadows, and interactive states correctly — including the Yass theme's signature hover glow effect on interactive elements.

**Why this priority**: Theme consistency is a hard requirement. If components break visually under any palette, they cannot be shipped in production pages.

**Independent Test**: Can be tested by toggling the theme switcher on `/preview` and visually inspecting each of the 12 new component sections under all 3 palettes.

**Acceptance Scenarios**:

1. **Given** the preview page is on Dark Glass Teal, **When** the user switches to Warm Parchment, **Then** all 12 new component sections update their backgrounds, text colors, borders, and accents to match the warm palette.
2. **Given** the preview page is on the Yass Girl palette, **When** the user hovers over interactive elements (Dialog trigger button, Dropdown trigger, Toast trigger buttons), **Then** the hover glow effect (`box-shadow`) appears consistently, matching the existing glow behavior on Button and Card elements.
3. **Given** any palette is active, **When** the user inspects Badge variants, **Then** the status, category, and health indicator colors remain distinguishable and readable against the current palette's background.

---

### Edge Cases

- What happens if a shadcn component fails to install in JavaScript mode? The component should be excluded from the preview page and a console warning should note the missing component rather than breaking the entire page.
- What happens if the Toast provider (Sonner) is not mounted at the app level? The toast trigger buttons should render but toasts will not fire. The Sonner `<Toaster />` component must be placed in the layout or preview shell.
- What happens if the preview page is loaded on a narrow viewport? All component sections should remain usable — the Table may scroll horizontally, and the Dialog should be responsive.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST install 12 shadcn/ui components (Badge, Select, Checkbox, Dialog, Table, Textarea, Label, Tabs, Tooltip, Toast/Sonner, Skeleton, Dropdown Menu) in JavaScript mode via `npx shadcn@latest add`
- **FR-002**: Each of the 12 components MUST have its own `<section>` on the `/preview` page following the existing `SectionHeading` pattern
- **FR-003**: All preview content MUST use realistic reentry-themed data — organization names, resource categories (Housing, Employment, Legal Aid), statuses (Active, Needs Review, Archived), and King County locations
- **FR-004**: Interactive components (Dialog, Toast, Dropdown Menu, Tooltip, Select, Checkbox, Tabs) MUST be fully functional — not just visual renders
- **FR-005**: All 12 components MUST theme correctly across all 3 palettes (Dark Glass Teal, Warm Parchment, Yass Girl) using existing CSS variable tokens
- **FR-006**: The Yass Girl theme's hover glow effect MUST naturally extend to new interactive elements (Dialog triggers, Dropdown triggers, Toast trigger buttons) via the existing `[data-slot]` mechanism
- **FR-007**: The Toast system MUST include a `<Toaster />` provider component in the preview shell or layout to enable toast notifications
- **FR-008**: The Table section MUST display 4–5 rows of sample data across 4 columns with realistic reentry-domain content
- **FR-009**: The Skeleton section MUST show both card-shaped and table-row loading placeholders with animation
- **FR-010**: Badge MUST demonstrate three variant groups: status (Active, Needs Review, Archived), category tags (Housing, Employment, Legal Aid), and link health indicators (green, yellow, red)
- **FR-011**: All generated component files MUST be `.jsx` (no TypeScript) and placed in `app/src/components/ui/`
- **FR-012**: No new routes or pages MUST be created — all previews go on the existing `/preview` page

### Key Entities

- **Component Section**: A preview section on the `/preview` page containing one shadcn/ui component with realistic sample content and interactive behavior
- **Palette**: One of three visual themes (Dark Glass Teal, Warm Parchment, Yass Girl) controlled by a theme toggle, applied via CSS custom properties
- **Sample Data**: Hardcoded, realistic reentry-domain content (resource names, categories, statuses, locations) used to populate preview components

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 12 component sections render without errors on the `/preview` page under each of the 3 palettes (36 total section-palette combinations verified)
- **SC-002**: All 7 interactive components (Dialog, Toast, Dropdown Menu, Tooltip, Select, Checkbox, Tabs) respond to user interaction (click, hover, toggle) as expected
- **SC-003**: The Yass Girl hover glow effect appears on all new interactive trigger elements, matching existing Button and Card glow behavior
- **SC-004**: The preview page loads in under 3 seconds on a standard development machine with all 12 new sections visible
- **SC-005**: Zero TypeScript files are introduced — all generated components are `.jsx`

## Assumptions

- The existing theme toggle on `/preview` (via `PreviewShell`) will continue to function with the added sections without modification
- shadcn/ui's `npx shadcn@latest add` CLI supports all 12 components in JavaScript mode (`"tsx": false`) without manual conversion
- The Sonner toast library (used by shadcn's Toast component) is compatible with the current Next.js and React versions in the project
- The existing `[data-slot="button"]` and `[data-slot="card"]` glow selectors in the Yass theme will automatically apply to new shadcn components that use matching `data-slot` attributes; components without `data-slot` may need targeted CSS additions
- All preview data is hardcoded — no API calls, database queries, or data fetching is involved

## Scope Boundaries

**In scope:**
- Installing 12 shadcn/ui components via CLI
- Adding 12 preview sections to `/preview/page.js`
- Mounting Sonner `<Toaster />` provider for toast functionality
- Hardcoded reentry-themed sample data for all sections

**Out of scope:**
- Date Picker, Accordion, Sheet, Popover, Command components
- New routes or pages
- API integration or real data fetching
- Modifications to the existing PreviewShell, theme toggle, or global CSS (beyond what Sonner requires)
- Mobile-specific responsive design (basic responsiveness is expected, but no mobile-first optimization)
