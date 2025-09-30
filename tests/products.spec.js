import 'dotenv/config'
import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest'
import { initDb, resetDb, closeDb } from '../src/db.js'
import { createProduct, getProducts, countProducts } from '../src/productsRepo.js'

describe('Products integration (Postgres + Vitest)', () => {
  beforeAll(async () => {
    await initDb()
  })

  beforeEach(async () => {
    await resetDb()
  })

  afterAll(async () => {
    await closeDb()
  })

  it('createProduct inserts and returns a product with id and fields', async () => {
    const p = await createProduct({ name: 'Laptop', price: 999.99 })
    expect(p).toHaveProperty('id')
    expect(typeof p.id).toBe('number')
    expect(p.name).toBe('Laptop')
    expect(p.price).toBeCloseTo(999.99, 2)
    expect(new Date(p.created_at).toString()).not.toBe('Invalid Date')
  })

  it('getProducts returns array with the right shape', async () => {
    await createProduct({ name: 'Mouse', price: 15.5 })
    await createProduct({ name: 'Keyboard', price: 35 })
    const list = await getProducts()
    expect(Array.isArray(list)).toBe(true)
    expect(list.length).toBe(2)
    expect(list[0]).toMatchObject({ id: expect.any(Number), name: expect.any(String), price: expect.any(Number) })
  })

  it('countProducts reflects DB changes', async () => {
    const c0 = await countProducts()
    expect(c0).toBe(0)
    await createProduct({ name: 'USB-C Cable', price: 9.9 })
    const c1 = await countProducts()
    expect(c1).toBe(1)
  })
})
