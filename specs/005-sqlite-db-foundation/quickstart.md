# Quickstart: SQLite Database Foundation

**Feature**: 005-sqlite-db-foundation

## Prerequisites

- Node.js (LTS)
- npm

## Setup

```bash
# From repo root
cd app
npm install better-sqlite3
```

## Usage

### Automatic (on app startup)

```bash
cd app
npm run dev
# Migrations run automatically on first request that touches the database
```

### Manual CLI

```bash
# Run pending migrations
npm run db:migrate

# Seed sample data (optional, for dev/testing)
npm run db:seed
```

### In Code (Next.js Route Handlers)

```javascript
// Any route handler or server component
import { db } from '@/lib/db';

// db is ready — migrations already applied, foreign keys ON
const resources = db.prepare('SELECT * FROM resources WHERE status = ?').all('active');
```

### Many-to-Many Helper

```javascript
import { db } from '@/lib/db';
import { setManyToMany } from '@/lib/db/helpers';

// Set categories for a resource (replaces existing)
setManyToMany(db, 'resource_categories', 'resource_id', 'category_id', resourceId, [1, 3, 7]);
```

## File Layout

```
app/src/lib/db/
├── index.js       # Import this — singleton connection + auto-migrate
├── migrate.js     # Migration runner (used by index.js and scripts/migrate.js)
└── helpers.js     # setManyToMany() helper

db/
├── migrations/
│   ├── 001_schema.sql      # All tables + indexes
│   └── 002_seed_data.sql   # 22 categories + 6 offense types
├── seed/
│   └── sample-resources.sql  # Optional dev data
└── resource-hub.db           # Generated (gitignored)

scripts/
├── migrate.js     # npm run db:migrate
└── seed.js        # npm run db:seed
```

## Verify Setup

After running the dev server or `npm run db:migrate`:

```bash
# Check tables exist (requires sqlite3 CLI)
sqlite3 db/resource-hub.db ".tables"
# Expected: _migrations categories client_needs clients offense_types ...

# Check categories seeded
sqlite3 db/resource-hub.db "SELECT COUNT(*) FROM categories;"
# Expected: 22

# Check foreign keys enabled
sqlite3 db/resource-hub.db "PRAGMA foreign_keys;"
# Expected: 1
```
