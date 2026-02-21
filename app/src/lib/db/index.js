import Database from 'better-sqlite3';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import { migrate } from './migrate.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Resolve db path relative to repo root (app/src/lib/db/ → ../../../../db/)
const repoRoot = path.resolve(__dirname, '..', '..', '..', '..');
const dbDir = path.join(repoRoot, 'db');
const dbPath = path.join(dbDir, 'resource-hub.db');

// Create db directory if missing
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new Database(dbPath);

// Enable foreign key enforcement per CLAUDE.md requirement
db.pragma('foreign_keys = ON');

// Run pending migrations on first import
migrate(db);

export { db };
