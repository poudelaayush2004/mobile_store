/**
 * Verify admin dashboard functionality end-to-end.
 * Run: npx playwright test --config=scripts/verify-admin.mjs scripts/verify-admin.spec.js
 */
import { defineConfig } from '@playwright/test'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  testDir: path.join(__dirname),
  testMatch: 'verify-admin.spec.js',
  timeout: 60000,
  use: {
    baseURL: 'http://localhost:5179',
    headless: true,
    viewport: { width: 1280, height: 720 },
  },
})