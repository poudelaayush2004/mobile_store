import { chromium } from '@playwright/test'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.resolve(__dirname, '../.claude/screenshots')

const browser = await chromium.launch()

// ── Desktop (1440x900) ──────────────────────────────────────────────────
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5174/products', { waitUntil: 'networkidle' })
await page.waitForTimeout(700)
await page.screenshot({ path: path.join(outDir, 'products-desktop-top.png') })

// Full page
await page.screenshot({ path: path.join(outDir, 'products-desktop-full.png'), fullPage: true })

// Scrolled to grid + pagination
await page.evaluate(() => window.scrollTo(0, 500))
await page.waitForTimeout(400)
await page.screenshot({ path: path.join(outDir, 'products-desktop-grid.png') })

await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await page.waitForTimeout(400)
await page.screenshot({ path: path.join(outDir, 'products-desktop-bottom.png') })

// ── Filtered by category (headphones) ───────────────────────────────────
const catPage = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await catPage.goto('http://localhost:5174/products?category=headphones', { waitUntil: 'networkidle' })
await catPage.waitForTimeout(700)
await catPage.screenshot({ path: path.join(outDir, 'products-desktop-category.png') })

// ── Empty state: impossible category ────────────────────────────────────
const emptyPage = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await emptyPage.goto('http://localhost:5174/products?category=nonexistent&minRating=4.8', { waitUntil: 'networkidle' })
await emptyPage.waitForTimeout(700)
await emptyPage.screenshot({ path: path.join(outDir, 'products-desktop-empty.png') })

// ── Mobile (390x844) ────────────────────────────────────────────────────
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } })
await mobile.goto('http://localhost:5174/products', { waitUntil: 'networkidle' })
await mobile.waitForTimeout(700)
await mobile.screenshot({ path: path.join(outDir, 'products-mobile-top.png') })

// Mobile full page
await mobile.screenshot({ path: path.join(outDir, 'products-mobile-full.png'), fullPage: true })

// Open filter drawer
await mobile.getByRole('button', { name: /Filters/ }).click()
await mobile.waitForTimeout(500)
await mobile.screenshot({ path: path.join(outDir, 'products-mobile-drawer.png') })

// Close drawer
await mobile.getByRole('button', { name: 'Close filters' }).click()
await mobile.waitForTimeout(300)

// Scrolled to grid
await mobile.evaluate(() => window.scrollTo(0, 600))
await mobile.waitForTimeout(400)
await mobile.screenshot({ path: path.join(outDir, 'products-mobile-grid.png') })

// Scrolled to bottom (pagination)
await mobile.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await mobile.waitForTimeout(400)
await mobile.screenshot({ path: path.join(outDir, 'products-mobile-bottom.png') })

// ── Tablet (768x1024) ───────────────────────────────────────────────────
const tablet = await browser.newPage({ viewport: { width: 768, height: 1024 } })
await tablet.goto('http://localhost:5174/products', { waitUntil: 'networkidle' })
await tablet.waitForTimeout(700)
await tablet.screenshot({ path: path.join(outDir, 'products-tablet-top.png') })
await tablet.screenshot({ path: path.join(outDir, 'products-tablet-full.png'), fullPage: true })

// Open drawer on tablet
await tablet.getByRole('button', { name: /Filters/ }).click()
await tablet.waitForTimeout(500)
await tablet.screenshot({ path: path.join(outDir, 'products-tablet-drawer.png') })

await browser.close()
console.log('done')
