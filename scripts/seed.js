import { db } from '../app/src/lib/db/index.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const seedFile = path.join(__dirname, '..', 'db', 'seed', 'sample-resources.sql');

const sql = fs.readFileSync(seedFile, 'utf-8').trim();
if (sql) {
  db.exec(sql);
  console.log('Seed data loaded from sample-resources.sql.');
} else {
  console.log('Seed file is empty, nothing to load.');
}
process.exit(0);
