/**
 * Verify customer account functionality end-to-end.
 * Run: npx playwright test --config=scripts/verify-account.mjs scripts/verify-account.spec.js
 */
import { defineConfig } from '@playwright/test'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  testDir: path.join(__dirname),
  testMatch: 'verify-account.spec.js',
  timeout: 60000,
  use: {
    baseURL: 'http://localhost:5173',
    headless: true,
    viewport: { width: 1280, height: 720 },
  },
})