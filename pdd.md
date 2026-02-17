# Product Design Document (PDD): Reentry Resource Hub MVP

**Version:** 1.0
**Date:** February 17, 2026
**Status:** Approved for Execution

## 1. Executive Summary
A lightweight web application designed to help a peer support specialist efficiently discover, manage, and share reentry resources. The MVP focuses on reducing manual research time via AI automation (n8n) while maintaining a clean, easily searchable database of verified resources.

### Core Architecture
- **Frontend:** Next.js (App Router, Pure JS), Tailwind CSS v4, shadcn/ui.
- **Backend:** Node.js + Express (REST API).
- **Database:** SQLite (`better-sqlite3`).
- **Automation:** n8n (Self-hosted/Desktop) + Ollama (Local LLM) + Puppeteer.

---

## 2. MVP Scope & Features

### Feature A: Resource Database Management
**Goal:** Create a single source of truth for reentry resources.
- [ ] **Database Schema:** Create `resources` table with fields for organization, eligibility, and status.
- [ ] **CRUD API:** Express endpoints (`GET`, `POST`, `PUT`, `DELETE`) for managing resources.
- [ ] **Frontend UI:**
    -   Resource Catalog (Grid/List view with pagination).
    -   Add/Edit Resource Forms (using shadcn `Form` components).
    -   Delete confirmation modal.

**Acceptance Criteria:**
- User can create a new resource with all required fields (Name, Category, Location, Description).
- User can update any field of an existing resource.
- Soft-delete implemented (status -> 'archived').

### Feature B: AI Resource Discovery (n8n)
**Goal:** Automate the finding of *new* potential resources.
- [ ] **n8n Workflow:**
    -   **Trigger:** Weekly Cron or Manual Webhook.
    -   **Action:** Search Google/Bing for queries (e.g., "Seattle reentry housing").
    -   **Scrape:** Visit top 10 results using Puppeteer/Browserless.
    -   **Extract:** Use standard LLM (Ollama) to extract JSON data (Name, URL, Description, Eligibility).
    -   **Output:** POST valid candidates to `/api/pending-resources`.
- [ ] **Inbox UI:**
    -   Display `pending_resources` in a review dashboard.
    -   "Approve" button moves item to `resources` table.
    -   "Reject" button deletes/archives item.
- [ ] **n8n Deep Search:**
    -   Add a "Deep Search" button to the Inbox UI.
    -   When clicked, n8n will perform a deep search for all resources (pulling in `N` pages/links).
    -   Display the results in a new modal.
    -   Allow the user to approve or reject the results.

**Acceptance Criteria:**
- n8n workflow runs successfully and hits the `POST` endpoint.
- "Inbox" page shows real data sent from n8n.
- Approving an item removes it from Inbox and adds it to the main Resource Catalog.

### Feature C: AI Link Validation (n8n)
**Goal:** Ensure no broken links in the database.
- [ ] **n8n Workflow:**
    -   **Trigger:** Weekly Cron.
    -   **Action:** Fetch all active resources via `GET /api/resources`.
    -   **Check:** HTTP HEAD/GET request to `website_url`.
    -   **Update:** If 404/Error, update resource status to `needs_review` via `PUT`.
- [ ] **UI Indicators:**
    -   Visual badge (Green/Red) on resource cards based on validation status.

**Acceptance Criteria:**
- Manually triggering the workflow updates the status of a resource with a broken URL.
- UI reflects the new status immediately after refresh.

### Feature D: Resource Search & Filtering
**Goal:** Quick access to specific resources during client calls.
- [ ] **Search Bar:** Real-time filtering by organization name or description.
- [ ] **Filters:**
    -   Category (Multi-select: Housing, Jobs, Legal, etc.).
    -   Location (Dropdown: City/County).
    -   Status (Active vs. Needs Review).

**Acceptance Criteria:**
- Typing "Housing" in search shows only housing-related results.
- Selecting "Seattle" hides non-Seattle resources.

### Feature E: Basic Client Management
**Goal:** Simple tracking of who has been referred where.
- [ ] **Database Schema:** `clients` and `referrals` tables.
- [ ] **Client CRUD:** Manage Client Profiles (Name, Contact, Needs).
- [ ] **Referral Logging:** "Refer" button on Resource Card -> Select Client -> Save.
- [ ] **Client History:** View list of referrals on Client Detail page.

**Acceptance Criteria:**
- User can create a client profile.
- User can log a referral to a specific resource.
- Client page shows correct history of referrals.

---

## 3. Milestones & Timeline

### Phase 1: Foundation (Current)
- [ ] Initialize Next.js project (Tailwind 4, shadcn/ui).
- [ ] Set up Express Server & SQLite DB connection.
- [ ] Define Database Schema (SQL migration scripts).

### Phase 2: Core Resource Management
- [ ] Implement Resources CRUD API.
- [ ] Build Resource Catalog & Forms.
- [ ] Implement Search & Filter logic.

### Phase 3: Automation Integration
- [ ] Create `pending_resources` endpoint.
- [ ] Build n8n Discovery Workflow.
- [ ] Build Inbox UI for approval.
- [ ] Build n8n Validation Workflow.

### Phase 4: Client Module & Polish
- [ ] Implement Clients CRUD.
- [ ] Implement Referral logging.
- [ ] UI Polish (Dark mode, verified checks).
- [ ] Final User Review.

---

## 4. Technical Constraints
- **Styling:** Must use pure Tailwind v4 syntax (CSS variables) + shadcn/ui.
- **Database:** `better-sqlite3` strictly. No ORM (raw SQL or query builder like Kysely allowed if simple, but `better-sqlite3` preferred for control).
- **Validation:** Zod for API input validation.
- **Language:** JavaScript (ES6+ Modules) for both frontend and backend.
