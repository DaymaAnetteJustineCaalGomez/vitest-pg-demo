import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;
const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pool = new Pool({
  host: process.env.POSTGRES_HOST || '127.0.0.1',
  port: Number(process.env.POSTGRES_PORT || 5433),
  user: process.env.POSTGRES_USER || 'testuser',
  password: process.env.POSTGRES_PASSWORD || 'testpass',
  database: process.env.POSTGRES_DB || 'testdb',
  ssl: false, // explícito por si acaso
});

async function waitForDb(maxTries = 60, delayMs = 1000) {
  for (let i = 1; i <= maxTries; i++) {
    try {
      await pool.query('SELECT 1');
      console.log('DB is ready ✅');
      return;
    } catch (e) {
      console.log(`DB not ready (${i}/${maxTries})... code=${e.code || 'n/a'} msg=${e.message}`);
      await new Promise(r => setTimeout(r, delayMs));
    }
  }
  throw new Error('DB did not become ready in time');
}

async function run() {
  await waitForDb();
  const schemaPath = path.join(__dirname, '../sql/schema.sql');
  const sql = fs.readFileSync(schemaPath, 'utf-8');
  await pool.query(sql);
  console.log('✅ Base inicializada con sql/schema.sql');
  await pool.end();
}

run().catch((e) => {
  console.error('❌ Error inicializando la base:', e);
  process.exit(1);
});

