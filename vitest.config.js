import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    reporters: ['default'],
    pool: 'threads',
    maxThreads: 1,
    minThreads: 1,
  },
})
