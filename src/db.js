import { Pool } from 'pg'
import 'dotenv/config'

const connectionString = process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/vitest_db'

export const pool = new Pool({ connectionString })

export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL CHECK (char_length(name) > 0),
      price NUMERIC(10,2) NOT NULL CHECK (price >= 0),
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `)
}

export async function resetDb() {
  await pool.query('TRUNCATE TABLE products RESTART IDENTITY;')
}

export async function closeDb() {
  await pool.end()
}

export async function query(text, params) {
  return pool.query(text, params)
}
