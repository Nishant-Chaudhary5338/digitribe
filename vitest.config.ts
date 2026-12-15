import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./', import.meta.url)) } },
  test: {
    environment: 'node',
    setupFiles: ['./tests/store/setup.ts'],
    include: ['tests/store/**/*.test.ts', 'tests/unit/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: ['lib/store/**', 'server/store/**'],
      reporter: ['text', 'html'],
    },
  },
})
