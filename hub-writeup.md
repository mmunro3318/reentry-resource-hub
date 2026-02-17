# Product Design Document: Reentry Resource Hub MVP

**Project Name:** Reentry Resource Hub (working title)  
**Version:** 0.1 (MVP)  
**Date:** February 17, 2026  
**Product Owner:** [Your Name]  
**Target User:** Peer Support Specialist (single user test case)

***

## Executive Summary

A lightweight web application designed to help a peer support specialist efficiently discover, manage, and share reentry resources for recently incarcerated individuals. The MVP focuses on AI-driven resource discovery and database sanitation, with manual client management and a curated resource directory. Built for a single user (no authentication required initially) to validate product-market fit before scaling to organizations with compliance requirements. [figma](https://www.figma.com/resource-library/product-requirements-document/)

**Core Value Proposition:** Stop wasting hours searching for dead links and outdated resources—let AI maintain an always-current, growing database of reentry services while you focus on supporting clients.

***

## Product Goals & Success Metrics

### Primary Goals
1. **Automate resource discovery:** AI agent finds 20+ new valid resources per week across King County, WA
2. **Maintain resource accuracy:** 95%+ link validation rate; dead links flagged within 7 days
3. **Reduce manual overhead:** Cut resource research time by 60% for peer support specialist

### Success Metrics (3-month MVP period)
- **Resource database growth:** 200+ resources cataloged and verified
- **Link health:** <5% broken links at any given time
- **User satisfaction:** Peer support specialist reports tool saves 5+ hours/week
- **Client outcomes:** Track application submissions (manual logging for MVP)

***

## User Persona

**Name:** Marcus (peer support specialist)  
**Context:** Formerly incarcerated, works independently connecting justice-impacted individuals to resources  
**Pain Points:**
- Spends hours searching for resources scattered across government sites, nonprofits, church bulletins
- Dead links waste time and erode client trust
- Hard to remember which resources serve which populations
- No central place to track which clients applied where

**Tech Comfort:** Moderate; uses Google Sheets and basic case management tools

***

## Scope & Features

### IN SCOPE (MVP)

#### 1. Resource Database Management [PRIORITY 1]
**User Stories:**
- As a user, I can view all resources organized by category so I can quickly find what I need
- As a user, I can manually add new resources with all relevant details
- As a user, I can edit or delete resources I've added
- As a user, I can see when each resource was last verified

**Technical Requirements:**
- PostgreSQL database with resources table
- CRUD interface for resource management
- Fields captured: [geeksforgeeks](https://www.geeksforgeeks.org/dbms/how-to-design-a-database-for-mvp/)
  - **Basic Info:** Organization name, description, website URL, phone, email, physical address
  - **Eligibility:** Geographic area served (city/county/state), gender restrictions, offense restrictions (sex offenses, violence, etc.), age limits, family status requirements
  - **Category Tags** (multi-select): Housing, Shelters, Clothes/Supplies, Food, Hygiene, Education, Medical, Dental, Mental Health, Driver's License, Trainings, Volunteer, Jobs, Legal, Transportation, Resume/Work Skills, Treatment, Grants/Scholarships, Childcare, Benefits
  - **Meta Data:** Date added, last verified date, status (active/needs review/deprecated), source (manual/AI-discovered), confidence score

#### 2. AI Resource Discovery Agent [PRIORITY 1]
**User Stories:**
- As a user, I want AI to automatically find new resources so I don't have to manually search
- As a user, I want discovered resources sent to an inbox for review before adding to the main database
- As a user, I can approve or reject discovered resources with one click

**Technical Requirements:**
- Python microservice with scheduled job (runs weekly initially)
- Web scraping workflow: [relevanceai](https://relevanceai.com/templates/repeatedly-scrape-website-until-success-602b7)
  1. Generate search queries based on categories + location ("Seattle emergency shelter", "King County job training reentry")
  2. Scrape Google results + visit top 10-15 pages per query
  3. Extract organization names, contact info, descriptions using GPT-4/Claude
  4. Check for reentry-specific keywords ("formerly incarcerated", "justice involved", "reentry", "second chance")
  5. Deduplicate against existing database using URL matching + semantic similarity
  6. Score confidence (0-100%) based on data completeness and keyword relevance
- **Inbox System:**
  - Discovered resources stored in `pending_resources` table
  - Admin dashboard shows pending resources with preview
  - Approve → moves to main resources table
  - Reject → archives with reason for training data
  - Bulk approve option for high-confidence matches (>85%)

#### 3. AI Link Validation Agent [PRIORITY 1]
**User Stories:**
- As a user, I want broken links automatically detected so I don't send clients to dead ends
- As a user, I want AI to attempt fixing broken links before flagging them for review

**Technical Requirements:**
- Python microservice with scheduled job (runs weekly) [relevanceai](https://relevanceai.com/templates/repeatedly-scrape-website-until-success-602b7)
- Validation workflow:
  1. HTTP request to each resource URL; retry 3x with delays if timeout
  2. Log response codes (200=good, 404/410=dead, 429=rate limited, 5xx=temporary issue)
  3. For dead links: search "[org name] [city]" and attempt to find updated URL
  4. If new URL found, test it and auto-update if confident match (>90% similarity in org name/description)
  5. If no match found, flag resource as "needs review" and notify user
- Phone validation (optional for MVP):
  - Use Twilio Lookup API to verify numbers are active
  - Flag disconnected numbers

#### 4. Basic Client Management [PRIORITY 2]
**User Stories:**
- As a user, I can add/edit/delete client profiles
- As a user, I can track which resources I've referred clients to
- As a user, I can filter resources by client eligibility criteria

**Technical Requirements:**
- `clients` table with fields:
  - Name, DOB, gender, housing status (homeless/sheltered/housed)
  - Location (zip code), phone, email
  - Tags/needs (checkboxes matching resource categories)
  - Offense type (for eligibility filtering), release date
  - Notes field (free text)
- `client_applications` join table tracking referrals:
  - Client ID, resource ID, date referred, status (referred/applied/accepted/denied), notes
- Client detail page shows:
  - Profile info (editable)
  - Application history table
  - "Recommended resources" section: filter all resources by client's location + eligibility

#### 5. Resource Search & Filtering [PRIORITY 2]
**User Stories:**
- As a user, I can search resources by name or keyword
- As a user, I can filter by category tags
- As a user, I can filter by location
- As a user, I can see resource details including application instructions

**Technical Requirements:**
- Full-text search on organization name + description
- Multi-select category filter (AND/OR logic)
- Location filter (exact match on city/county for MVP; radius search for future)
- Resource detail modal/page showing:
  - Full contact info with click-to-call/email
  - AI-generated summary (if available)
  - Application steps/requirements
  - Link health status indicator (green checkmark/yellow warning/red X)
  - "Refer client" button → select from client dropdown, log referral

### OUT OF SCOPE (Post-MVP)
- Multi-user authentication/accounts
- Data encryption/HIPAA compliance
- Automated form filling
- Bulk application workflows
- SMS notifications
- Mobile app
- Outcome analytics dashboard
- Integration with other case management systems
- Document storage for client files

***

## Technical Architecture

### Stack [luisdeavila](https://luisdeavila.com/2024/03/08/balancing-db-schema-flexibility-with-scalability-in-mvp-web-apps/)
- **Frontend:** React + Next.js (TypeScript)
- **Backend:** Node.js + Express (REST API)
- **Database:** PostgreSQL (hosted on Supabase or Neon for easy MVP setup)
- **AI/Automation:** Python microservices (FastAPI)
  - OpenAI GPT-4 or Claude for text extraction/summarization
  - Playwright for web scraping
  - Scheduled with cron jobs or Celery
- **Hosting:** Vercel (frontend + API routes) + Railway/Render (Python services)
- **Version Control:** GitHub

### Database Schema (Simplified for MVP) [geeksforgeeks](https://www.geeksforgeeks.org/dbms/how-to-design-a-database-for-mvp/)

```sql
-- Resources table (first-class object)
CREATE TABLE resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_name VARCHAR(255) NOT NULL,
  description TEXT,
  website_url VARCHAR(500),
  phone VARCHAR(20),
  email VARCHAR(255),
  address TEXT,
  city VARCHAR(100),
  county VARCHAR(100),
  state VARCHAR(2) DEFAULT 'WA',
  categories TEXT[], -- Array of category tags
  eligibility_notes TEXT,
  gender_restriction VARCHAR(50), -- 'any', 'male', 'female', 'nonbinary'
  offense_restrictions TEXT[], -- e.g., ['no_sex_offenses', 'no_violent']
  age_min INT,
  age_max INT,
  status VARCHAR(50) DEFAULT 'active', -- 'active', 'needs_review', 'deprecated'
  source VARCHAR(50) DEFAULT 'manual', -- 'manual', 'ai_discovered'
  confidence_score INT, -- 0-100 for AI-discovered resources
  last_verified TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Pending resources (inbox for AI discoveries)
CREATE TABLE pending_resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_name VARCHAR(255),
  description TEXT,
  website_url VARCHAR(500),
  phone VARCHAR(20),
  email VARCHAR(255),
  address TEXT,
  categories TEXT[],
  confidence_score INT,
  raw_data JSONB, -- Store scraped HTML/metadata for review
  discovered_at TIMESTAMP DEFAULT NOW()
);

-- Clients table
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  dob DATE,
  gender VARCHAR(50),
  phone VARCHAR(20),
  email VARCHAR(255),
  zip_code VARCHAR(10),
  housing_status VARCHAR(50),
  offense_type VARCHAR(100),
  release_date DATE,
  needs_tags TEXT[], -- Categories client needs help with
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Client applications/referrals
CREATE TABLE client_referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
  resource_id UUID REFERENCES resources(id) ON DELETE CASCADE,
  referred_date DATE DEFAULT CURRENT_DATE,
  status VARCHAR(50) DEFAULT 'referred', -- 'referred', 'applied', 'accepted', 'denied', 'no_response'
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Link validation logs
CREATE TABLE validation_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resource_id UUID REFERENCES resources(id) ON DELETE CASCADE,
  check_date TIMESTAMP DEFAULT NOW(),
  status_code INT,
  is_valid BOOLEAN,
  error_message TEXT,
  attempted_fix TEXT -- If AI tried to find new URL
);
```

### API Endpoints (MVP)

**Resources:**
- `GET /api/resources` - List all resources (with filters/search params)
- `GET /api/resources/:id` - Get single resource details
- `POST /api/resources` - Create new resource
- `PUT /api/resources/:id` - Update resource
- `DELETE /api/resources/:id` - Delete resource

**Pending Resources (Inbox):**
- `GET /api/pending-resources` - List pending discoveries
- `POST /api/pending-resources/:id/approve` - Approve and move to resources
- `POST /api/pending-resources/:id/reject` - Reject and archive

**Clients:**
- `GET /api/clients` - List all clients
- `GET /api/clients/:id` - Get client details + referral history
- `POST /api/clients` - Create client
- `PUT /api/clients/:id` - Update client
- `DELETE /api/clients/:id` - Delete client

**Referrals:**
- `POST /api/referrals` - Log new client referral
- `PUT /api/referrals/:id` - Update referral status

**AI Jobs (called by Python services):**
- `POST /api/ai/discovered-resources` - Bulk insert discovered resources into pending table
- `POST /api/ai/validation-results` - Update resource validation status

### AI Agent Pseudocode

**Resource Discovery Agent (runs weekly):**
```python
# discovery_agent.py
categories = ["housing", "jobs", "legal", "mental health", ...] # All 20 tags
location = "King County WA"

for category in categories:
    query = f"{category} reentry resources {location}"
    search_results = google_search(query, num_results=15)
    
    for result in search_results:
        try:
            page_content = scrape_with_playwright(result.url, timeout=10)
            extracted_data = extract_with_llm(page_content, schema={
                "org_name": "string",
                "description": "string",
                "contact_info": {...},
                "is_reentry_related": "boolean",
                "categories": ["array"]
            })
            
            if extracted_data.is_reentry_related:
                confidence = calculate_confidence(extracted_data)
                if not is_duplicate(extracted_data.org_name, result.url):
                    save_to_pending_resources(extracted_data, confidence)
        except Exception as e:
            log_error(e)
```

**Link Validation Agent (runs weekly):**
```python
# validation_agent.py
resources = get_all_active_resources()

for resource in resources:
    status_code, is_valid = check_url(resource.website_url, retries=3)
    
    if not is_valid and status_code in [404, 410]:
        # Attempt resurrection
        search_query = f"{resource.org_name} {resource.city}"
        new_url = search_for_updated_url(search_query)
        
        if new_url:
            new_status_code, new_is_valid = check_url(new_url)
            if new_is_valid:
                # Verify it's the same org with LLM
                similarity = verify_org_match(resource, new_url)
                if similarity > 0.9:
                    update_resource_url(resource.id, new_url)
                    log_validation(resource.id, "auto_fixed")
                else:
                    flag_for_review(resource.id, "possible_new_url", new_url)
            else:
                flag_for_review(resource.id, "link_dead", None)
        else:
            flag_for_review(resource.id, "link_dead", None)
    
    log_validation(resource.id, status_code, is_valid)
```

***

## UI/UX Mockup (Key Screens)

### 1. Dashboard/Home
- Header: "Reentry Resource Hub" + navigation (Resources | Clients | Inbox)
- Stats cards: "Total Resources: 147" | "Pending Review: 8" | "Active Clients: 23"
- Quick actions: "+ Add Resource" | "+ Add Client"
- Recent activity feed: "AI found 3 new housing resources" | "Link fixed: Seattle JustCare Project"

### 2. Resources Page
- Search bar (keyword search)
- Filter sidebar:
  - Category checkboxes (all 20 tags)
  - Location dropdown (cities in King County)
  - Status filter (active/needs review)
- Resource cards grid:
  - Org name (header)
  - Category tags (badges)
  - Contact info icons (phone/email/web)
  - Link health indicator (green ✓ / yellow ⚠ / red ✗)
  - Last verified: "2 days ago"
  - Action buttons: [Edit] [Refer Client] [View Details]

### 3. Resource Detail Modal
- Full organization info
- AI summary section (if available): "Seattle JustCare provides free legal aid for expungement and record sealing. Serves King County residents. No restrictions."
- Application steps (bulleted list)
- Verification history: "Last checked: Feb 15, 2026 (Valid)"
- Referral log: List of clients referred here with dates/statuses
- [Edit Resource] [Delete] [Refer Client]

### 4. Inbox Page (Pending Resources)
- Table view of AI-discovered resources:
  - Org Name | Categories | Confidence | Discovered Date | Actions
  - Actions: [✓ Approve] [✗ Reject] [View Raw Data]
- Bulk actions: "Select all high-confidence (85%+)" → [Bulk Approve]
- Rejected resources archived (link to archive view)

### 5. Clients Page
- Client list table:
  - Name | Release Date | Location | Active Referrals | [View]
- "+ Add Client" button
- Client detail page:
  - Profile section (editable inline)
  - Referral history table
  - "Recommended Resources" section: Auto-filtered list based on client's location + needs tags

***

## Development Roadmap

### Week 1-2: Foundation
- [x] Set up repo, dev environment
- [ ] Database schema + migrations
- [ ] Basic Express API scaffolding
- [ ] React frontend boilerplate + routing

### Week 3-4: Core CRUD
- [ ] Resources CRUD UI + API
- [ ] Clients CRUD UI + API
- [ ] Referrals logging functionality
- [ ] Search + filtering logic

### Week 5-6: AI Discovery Agent
- [ ] Python scraping service setup
- [ ] LLM integration for data extraction
- [ ] Pending resources inbox UI
- [ ] Approve/reject workflow

### Week 7-8: AI Validation Agent
- [ ] Link checking service
- [ ] Resurrection logic (search for updated URLs)
- [ ] Flag system + notifications
- [ ] Validation logs dashboard

### Week 9-10: Polish + Testing
- [ ] User testing with Marcus (peer support specialist)
- [ ] Bug fixes + UX refinements
- [ ] Performance optimization
- [ ] Documentation

### Week 11-12: Launch + Iterate
- [ ] Deploy to production
- [ ] Monitor AI agent performance
- [ ] Gather feedback
- [ ] Plan v2 features based on usage

***

## Risks & Mitigations

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| AI discovers too many false positives | High (inbox overwhelm) | Medium | Increase confidence threshold; improve keyword filtering; add training feedback loop |
| Web scraping gets blocked by sites | Medium (slower discovery) | Medium | Rotate user agents; implement rate limiting; use residential proxies if needed  [relevanceai](https://relevanceai.com/templates/repeatedly-scrape-website-until-success-602b7) |
| Links change faster than weekly validation | Medium (stale data) | Low | Allow users to manually report broken links; increase validation frequency for high-traffic resources |
| Database design needs major refactor | High (tech debt) | Low | Follow first-class objects principle  [luisdeavila](https://luisdeavila.com/2024/03/08/balancing-db-schema-flexibility-with-scalability-in-mvp-web-apps/); keep schema flexible with JSONB fields for extensibility |
| User finds manual data entry tedious | Medium (low adoption) | Medium | Prioritize bulk import from CSV; add browser extension to quickly capture resources while browsing |

***

## Post-MVP Roadmap (V2+)

**Phase 2 (Months 3-6):**
- Multi-user accounts with organization workspaces
- Resource sharing/export features
- Basic form automation for top 10 resources
- Mobile-responsive design improvements

**Phase 3 (Months 6-12):**
- Full automated application workflows
- Outcome tracking + analytics dashboard
- HIPAA compliance (encryption, audit logs, consent management)
- Integration with existing case management systems (APIs)

**Phase 4 (Year 2):**
- State/nonprofit partnerships
- Expand to multiple counties/states
- Community-driven resource contributions
- Grant funding + sustainability planning

***

## Open Questions
1. Should AI summarization run on discovery or on-demand (cost vs. UX)?
2. What's the acceptable false positive rate for discovered resources (5%? 10%)?
3. How should we handle resources that serve multiple counties (tags or separate entries)?
4. Should validation agent check phone numbers in MVP or defer to V2?

***

**Next Steps:**
1. Review PDD with Marcus (test user) for feedback
2. Finalize tech stack decisions (Supabase vs. Neon? OpenAI vs. Claude?)
3. Set up development environment + project management board
4. Begin Week 1-2 foundation work

***

This PDD provides a complete blueprint for building your MVP while staying focused on the core problem: keeping resource data accurate and discoverable. The AI-first approach to discovery and validation is what differentiates this from static resource directories, and the inbox approval system keeps your user in control while benefiting from automation. [atlassian](https://www.atlassian.com/software/confluence/templates/product-requirements)