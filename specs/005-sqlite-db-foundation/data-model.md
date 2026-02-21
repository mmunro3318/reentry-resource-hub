# Data Model: SQLite Database Foundation

**Date**: 2026-02-21
**Feature**: 005-sqlite-db-foundation
**Source**: [docs/schema-design-doc.md](../../docs/schema-design-doc.md)

## Entity Relationship Overview

```
categories (22 fixed) ──┬── resource_categories ──── resources
                        ├── pending_resource_categories ──── pending_resources
                        └── client_needs ──── clients

offense_types (6 fixed) ── resource_offense_restrictions ──── resources

clients ── referrals ── resources

resources ── validation_logs
```

## Lookup Tables

### categories
| Field | Type | Constraints |
|-------|------|-------------|
| id | INTEGER | PRIMARY KEY |
| name | TEXT | NOT NULL, UNIQUE |
| description | TEXT | — |

22 fixed entries. Shared by resource_categories, pending_resource_categories, and client_needs.

### offense_types
| Field | Type | Constraints |
|-------|------|-------------|
| id | INTEGER | PRIMARY KEY |
| name | TEXT | NOT NULL, UNIQUE |
| description | TEXT | — |

6 fixed entries: sex_offense, violent_offense, arson, drug_offense, dv_offense, felony.

## Core Tables

### resources
| Field | Type | Constraints | Default |
|-------|------|-------------|---------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | — |
| org_name | TEXT | NOT NULL | — |
| description | TEXT | — | — |
| website_url | TEXT | — | — |
| phone | TEXT | — | — |
| email | TEXT | — | — |
| address | TEXT | — | — |
| city | TEXT | — | — |
| county | TEXT | — | 'King' |
| state | TEXT | — | 'WA' |
| eligibility_notes | TEXT | — | — |
| gender_restriction | TEXT | — | 'any' |
| age_min | INTEGER | — | — |
| age_max | INTEGER | — | — |
| status | TEXT | — | 'active' |
| source | TEXT | — | 'manual' |
| confidence_score | INTEGER | — | NULL |
| last_verified | TEXT | — | — |
| created_at | TEXT | — | datetime('now') |
| updated_at | TEXT | — | datetime('now') |

**Status values**: 'active', 'needs_review', 'archived'
**Source values**: 'manual', 'ai_discovered'
**Gender values**: 'any', 'male', 'female', 'nonbinary'

**Indexes**: status, city, source

### pending_resources
| Field | Type | Constraints | Default |
|-------|------|-------------|---------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | — |
| org_name | TEXT | — | — |
| description | TEXT | — | — |
| website_url | TEXT | — | — |
| phone | TEXT | — | — |
| email | TEXT | — | — |
| address | TEXT | — | — |
| confidence_score | INTEGER | — | — |
| search_type | TEXT | — | 'discovery' |
| raw_data | TEXT | — | — |
| discovered_at | TEXT | — | datetime('now') |

**Search type values**: 'discovery', 'deep_search'

**Indexes**: discovered_at, search_type

### clients
| Field | Type | Constraints | Default |
|-------|------|-------------|---------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | — |
| name | TEXT | NOT NULL | — |
| dob | TEXT | — | — |
| gender | TEXT | — | — |
| phone | TEXT | — | — |
| email | TEXT | — | — |
| zip_code | TEXT | — | — |
| housing_status | TEXT | — | — |
| offense_type | TEXT | — | — |
| release_date | TEXT | — | — |
| notes | TEXT | — | — |
| created_at | TEXT | — | datetime('now') |
| updated_at | TEXT | — | datetime('now') |

**Housing status values**: 'homeless', 'sheltered', 'housed'

### referrals
| Field | Type | Constraints | Default |
|-------|------|-------------|---------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | — |
| client_id | INTEGER | NOT NULL, FK → clients(id) ON DELETE CASCADE | — |
| resource_id | INTEGER | NOT NULL, FK → resources(id) ON DELETE CASCADE | — |
| referred_date | TEXT | — | date('now') |
| status | TEXT | — | 'referred' |
| notes | TEXT | — | — |
| created_at | TEXT | — | datetime('now') |

**Status values**: 'referred', 'applied', 'accepted', 'denied', 'no_response'

**Indexes**: client_id, resource_id

### validation_logs
| Field | Type | Constraints | Default |
|-------|------|-------------|---------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | — |
| resource_id | INTEGER | NOT NULL, FK → resources(id) ON DELETE CASCADE | — |
| check_date | TEXT | — | datetime('now') |
| status_code | INTEGER | — | — |
| is_valid | INTEGER | — | 0 |
| error_message | TEXT | — | — |
| attempted_fix | TEXT | — | — |

**Indexes**: resource_id, check_date

## Junction Tables

### resource_categories
| Field | Type | Constraints |
|-------|------|-------------|
| resource_id | INTEGER | NOT NULL, FK → resources(id) ON DELETE CASCADE |
| category_id | INTEGER | NOT NULL, FK → categories(id) |

**PK**: (resource_id, category_id)

### resource_offense_restrictions
| Field | Type | Constraints |
|-------|------|-------------|
| resource_id | INTEGER | NOT NULL, FK → resources(id) ON DELETE CASCADE |
| offense_type_id | INTEGER | NOT NULL, FK → offense_types(id) |

**PK**: (resource_id, offense_type_id)

### pending_resource_categories
| Field | Type | Constraints |
|-------|------|-------------|
| pending_resource_id | INTEGER | NOT NULL, FK → pending_resources(id) ON DELETE CASCADE |
| category_id | INTEGER | NOT NULL, FK → categories(id) |

**PK**: (pending_resource_id, category_id)

### client_needs
| Field | Type | Constraints |
|-------|------|-------------|
| client_id | INTEGER | NOT NULL, FK → clients(id) ON DELETE CASCADE |
| category_id | INTEGER | NOT NULL, FK → categories(id) |

**PK**: (client_id, category_id)

## Internal Tables (not in schema design doc)

### _migrations
| Field | Type | Constraints |
|-------|------|-------------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT |
| filename | TEXT | NOT NULL, UNIQUE |
| applied_at | TEXT | DEFAULT datetime('now') |

Used internally by the migration runner to track applied migrations. Created automatically.

## Table Summary

| # | Table | Type | Columns |
|---|-------|------|---------|
| 1 | categories | Lookup | 3 |
| 2 | offense_types | Lookup | 3 |
| 3 | resources | Core | 20 |
| 4 | pending_resources | Core | 11 |
| 5 | clients | Core | 13 |
| 6 | referrals | Core | 7 |
| 7 | validation_logs | Core | 7 |
| 8 | resource_categories | Junction | 2 |
| 9 | resource_offense_restrictions | Junction | 2 |
| 10 | pending_resource_categories | Junction | 2 |
| 11 | client_needs | Junction | 2 |
| — | _migrations | Internal | 3 |

**Total: 11 schema tables + 1 internal tracking table**
