import { chromium } from '@playwright/test'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.resolve(__dirname, '../.claude/screenshots')

const browser = await chromium.launch()

// Desktop
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5174/', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)
await page.screenshot({ path: path.join(outDir, 'home-desktop-top.png') })

// Desktop full page
await page.screenshot({ path: path.join(outDir, 'home-desktop-full.png'), fullPage: true })

// Desktop scrolled to featured products
await page.evaluate(() => window.scrollTo(0, 900))
await page.waitForTimeout(400)
await page.screenshot({ path: path.join(outDir, 'home-desktop-categories.png') })

// Desktop scrolled to products
await page.evaluate(() => window.scrollTo(0, 1600))
await page.waitForTimeout(400)
await page.screenshot({ path: path.join(outDir, 'home-desktop-products.png') })

// Desktop scrolled to promo + new arrivals
await page.evaluate(() => window.scrollTo(0, 2800))
await page.waitForTimeout(400)
await page.screenshot({ path: path.join(outDir, 'home-desktop-promo.png') })

// Desktop scrolled to bottom (why choose us + testimonials + newsletter)
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await page.waitForTimeout(400)
await page.screenshot({ path: path.join(outDir, 'home-desktop-bottom.png') })

// Mobile
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } })
await mobile.goto('http://localhost:5174/', { waitUntil: 'networkidle' })
await mobile.waitForTimeout(600)
await mobile.screenshot({ path: path.join(outDir, 'home-mobile-top.png') })

// Mobile full page
await mobile.screenshot({ path: path.join(outDir, 'home-mobile-full.png'), fullPage: true })

// Mobile scrolled to categories
await mobile.evaluate(() => window.scrollTo(0, 700))
await mobile.waitForTimeout(400)
await mobile.screenshot({ path: path.join(outDir, 'home-mobile-categories.png') })

// Tablet
const tablet = await browser.newPage({ viewport: { width: 768, height: 1024 } })
await tablet.goto('http://localhost:5174/', { waitUntil: 'networkidle' })
await tablet.waitForTimeout(600)
await tablet.screenshot({ path: path.join(outDir, 'home-tablet.png') })
await tablet.screenshot({ path: path.join(outDir, 'home-tablet-full.png'), fullPage: true })

await browser.close()
console.log('done')
