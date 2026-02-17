# n8n Automation Design Document

**Version:** 0.1 (MVP)
**Date:** February 17, 2026

---

## 1. Overview

n8n is the sole automation and AI orchestration layer for the Reentry Resource Hub. No AI logic lives in the Next.js app — it only exposes REST API Route Handlers and triggers n8n webhooks.

**Hosting:** Docker self-hosted on `munrodev.uk` via Cloudflare tunnel.

**Architecture summary:**

```
┌──────────────────────┐  webhook/cron  ┌──────────────┐
│  Next.js (Vercel)    │ ────────────→  │   n8n        │
│  ┌────────────────┐  │                │  (Docker)    │
│  │ App Router (UI) │  │                └──────┬───────┘
│  │ Route Handlers  │  │                       │
│  │ (API: /api/*)   │  │         ┌─────────────┼─────────────┐
│  └────────────────┘  │         ▼             ▼             │
└──────────────────────┘   ┌──────────┐ ┌──────────┐        │
         ▲                 │  Ollama  │ │OpenRouter│        │
         │                 │ (local)  │ │  (API)   │        │
         │                 └──────────┘ └──────────┘        │
         └──────────────────────────────────────────────────┘
                    n8n calls Next.js API routes
```

---

## 2. Model Routing Strategy

All LLM calls go through n8n, which selects between local and API models per-task.

### Primary: Ollama (local)

- **Default model:** `phi-3.5-mini-instruct` — fast, lightweight, handles batch text extraction, tagging, and classification
- **Heavier model:** `llama3` or `mistral` — used for summarization and step extraction if Phi output quality is insufficient
- n8n selects model per-task via the Ollama HTTP API (`POST http://localhost:11434/api/generate`) with a configurable `model` parameter

### Fallback: OpenRouter (API)

- **Budget ceiling:** <$0.25/M tokens unless a specific workflow node overrides
- **Default models:** Kimi2, Gemini-3-Flash-Preview
- **Trigger conditions:**
  - Ollama health check fails (`GET http://localhost:11434/api/tags` returns error)
  - Task explicitly requires API-tier capability (configured per-node)

### Routing Logic (per LLM node)

```
[Ollama Health Check] → IF healthy → [Ollama API Call]
                        IF unhealthy → [OpenRouter API Call]
```

Implemented as an n8n IF node at the start of every LLM sub-workflow. The health check hits Ollama's `/api/tags` endpoint with a 3-second timeout.

### Model Configuration

| Task | Ollama Model | OpenRouter Fallback | Notes |
|------|-------------|-------------------|-------|
| Text extraction / tagging | phi-3.5-mini-instruct | Kimi2 | Bulk processing, speed matters |
| Summarization | phi-3.5-mini-instruct (try first) | Gemini-3-Flash-Preview | Upgrade locally to llama3/mistral if Phi struggles |
| Creative query generation | phi-3.5-mini-instruct | Kimi2 | Generate diverse search phrases |
| Org match verification | phi-3.5-mini-instruct | Gemini-3-Flash-Preview | Semantic similarity for dedup |

---

## 3. Workflow: Resource Discovery

**Triggers:** Weekly cron (Sunday midnight) OR manual webhook from frontend UI.

### Pipeline Steps

**Step 1 — Generate Search Queries**
- Start with a hardcoded base set: each of the 20 resource categories crossed with King County locations (Seattle, Tacoma, Kent, Bellevue, etc.)
  - Example: `"Seattle reentry housing"`, `"King County job training formerly incarcerated"`
- Feed the category list + location to the LLM and ask it to generate 10+ creative/alternative search queries per category to catch niche resources
  - Example prompt: *"Generate 10 diverse search queries to find reentry resources for [category] in King County, WA. Include slang, alternate phrasing, and community-specific terms."*
- Merge hardcoded + generated queries, deduplicate

**Step 2 — Search & Scrape**
- For each query: n8n HTTP Request node to a search API (Google Custom Search or SerpAPI)
- For top 10-15 results per query: HTTP Request node fetches page text content
- MVP uses HTTP Request (text extraction only) — no browser rendering
- **Future:** Puppeteer or Browserless node for JS-rendered pages and form navigation

**Step 3 — LLM Extraction**
- Send scraped page text to LLM with a structured extraction prompt
- Expected output (JSON):
  ```json
  {
    "org_name": "string",
    "description": "string",
    "website_url": "string",
    "phone": "string | null",
    "email": "string | null",
    "address": "string | null",
    "categories": ["Housing", "Legal"],
    "eligibility_notes": "string | null",
    "is_reentry_relevant": true,
    "confidence_score": 82
  }
  ```
- Filter: drop results where `is_reentry_relevant === false` or `confidence_score < 50`

**Step 4 — Deduplication**
- For each candidate: `GET /api/resources?url={website_url}` to check URL match
- If no URL match: compare `org_name` against existing resources via LLM similarity check
- Skip duplicates, pass new candidates forward

**Step 5 — Submit to Pending Inbox**
- `POST /api/pending-resources` with extracted data for each new candidate
- Frontend Inbox UI displays these for approve/reject

---

## 4. Workflow: Link Validation

**Trigger:** Weekly cron (Wednesday midnight — offset from Discovery to spread load).

### Pipeline Steps

1. **Fetch resources:** `GET /api/resources?status=active` — retrieve all active resource URLs
2. **HTTP check:** For each resource, HTTP HEAD request to `website_url`
   - 3 retries with exponential backoff (1s, 3s, 9s)
   - Classify: `200` = valid, `301/302` = redirect (update URL), `404/410` = dead, `429/5xx` = temporary
3. **Handle results:**
   - **Valid (200):** Log success, update `last_verified` timestamp via `PUT /api/resources/:id`
   - **Redirect (301/302):** Auto-update URL to final destination, log the change
   - **Dead (404/410):** Set resource `status = 'needs_review'` via `PUT /api/resources/:id`
   - **Temporary (429/5xx):** Log but don't change status; re-check next cycle
4. **Log all results:** `POST /api/validation-logs` with `{ resource_id, status_code, is_valid, error_message }`

### Status Badge Mapping (consumed by frontend)

| HTTP Result | Resource Status | Badge |
|-------------|----------------|-------|
| 200 | `active` | Green |
| 301/302 (auto-fixed) | `active` | Green |
| 429 / 5xx | `active` (unchanged) | Yellow |
| 404 / 410 | `needs_review` | Red |

---

## 5. Workflow: Deep Search

**Trigger:** Webhook, fired from the "Deep Search" button in the frontend Inbox UI.

Same pipeline as Resource Discovery with expanded scope:
- More results per query (25 instead of 10-15)
- LLM generates 20+ creative queries instead of 10
- Lower confidence threshold for submission (40 instead of 50) — user is actively reviewing
- Accepts optional parameters from the webhook payload:
  - `categories` — limit to specific categories (default: all)
  - `location` — override default King County scope

Results are POSTed to `/api/pending-resources` like Discovery. The frontend can filter by `discovered_at` timestamp to show only the Deep Search batch.

---

## 6. External Dependencies

### Next.js Route Handler Endpoints Required

| Endpoint | Method | Used By | Status |
|----------|--------|---------|--------|
| `/api/resources` | GET | Discovery (dedup), Validation (fetch URLs) | Planned |
| `/api/resources/:id` | PUT | Validation (update status/URL/last_verified) | Planned |
| `/api/pending-resources` | POST | Discovery, Deep Search (submit candidates) | Planned |
| `/api/validation-logs` | POST | Validation (log check results) | **Added to API spec** |

### Frontend Triggers Required

| UI Element | Action | n8n Endpoint |
|------------|--------|-------------|
| "Deep Search" button (Inbox page) | POST with optional category/location filters | `POST https://munrodev.uk/webhook/deep-search` |
| Discovery status indicator | GET last run status | `GET https://munrodev.uk/webhook/discovery-status` (optional) |

### Infrastructure

| Service | How | Notes |
|---------|-----|-------|
| n8n | Docker container | Persists workflows in mounted volume |
| Ollama | Docker container (same host) or local install | Needs GPU access for reasonable Phi speed |
| Cloudflare tunnel | `cloudflared` daemon | Routes `munrodev.uk` → local n8n instance |
| Search API | Google Custom Search or SerpAPI | Needs API key; free tier may suffice for MVP volume |

---

## 7. n8n Project Structure

```
n8n/
  workflows/              → Exported JSON workflow files (version controlled)
    discovery.json        → Weekly resource discovery workflow
    validation.json       → Weekly link validation workflow
    deep-search.json      → Manual deep search workflow
  docker-compose.yml      → n8n + Ollama service definitions
  .env.example            → Template: OLLAMA_URL, OPENROUTER_API_KEY, SEARCH_API_KEY, API_BASE_URL
  credentials.md          → Setup instructions for n8n credentials (Ollama, OpenRouter, search API)
```

### Environment Variables

```env
# n8n instance
N8N_PORT=5678
N8N_WEBHOOK_URL=https://munrodev.uk

# Next.js App (API Route Handlers)
API_BASE_URL=http://localhost:3000/api

# Ollama
OLLAMA_URL=http://localhost:11434

# OpenRouter (fallback)
OPENROUTER_API_KEY=your-key-here

# Search API
SEARCH_API_KEY=your-key-here
SEARCH_ENGINE_ID=your-cx-id    # Google Custom Search
```

---

## 8. Future Considerations (Post-MVP)

- **Puppeteer/Browserless integration** — for JS-rendered pages and automated form filling pipelines
- **Phone validation** — Twilio Lookup API to verify resource phone numbers are active
- **Link resurrection** — when a link dies, LLM searches for the org's new URL and auto-suggests a replacement
- **Confidence feedback loop** — track approve/reject rates per confidence tier to auto-tune thresholds
- **Rate limiting** — add configurable delays between scrape requests to avoid IP blocks
- **Notification sub-workflow** — send summary email/Slack message after Discovery or Validation runs complete
