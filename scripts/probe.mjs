import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto('http://localhost:5173/products/1')

const links = page.locator('header a')
const n = await links.count()
console.log('header links:', n)
for (let i = 0; i < n; i++) {
  const el = links.nth(i)
  console.log(`  ${i}: name="${await el.getAttribute('aria-label')}" html=${(await el.innerHTML()).slice(0, 120).replace(/\n/g, ' ')}`)
}

const cartLink = page.locator('header').getByRole('link', /Cart/i)
console.log('cartLink count:', await cartLink.count())
for (let i = 0; i < await cartLink.count(); i++) {
  const el = cartLink.nth(i)
  console.log(`  cart ${i} aria=${await el.getAttribute('aria-label')}`)
  const spans = el.locator('span')
  console.log(`    span count: ${await spans.count()}`)
  for (let s = 0; s < await spans.count(); s++) {
    console.log(`      span ${s}: "${await spans.nth(s).textContent()}"`)
  }
}

await browser.close()
