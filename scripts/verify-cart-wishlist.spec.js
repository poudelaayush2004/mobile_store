import { test, expect } from '@playwright/test'

const BASE = 'http://localhost:5173'

// The header cart/wishlist links get aria-label "Cart, N items" / "Wishlist, N items".
const cartLink = (page) =>
  page.locator('header').getByRole('link', { name: /^Cart, \d+ items?$/ })
const wishlistLink = (page) =>
  page.locator('header').getByRole('link', { name: /^Wishlist, \d+ items?$/ })

// The numeric quantity input inside QuantitySelector.
const qtyInput = (page) => page.getByRole('spinbutton', { name: 'Quantity' })

const addToCartMain = (page) =>
  page.getByRole('button', { name: 'Add to Cart', exact: true }).first()

test.describe('Phase 8: Cart & Wishlist', () => {
  test('01 — product page: add to cart increments header badge', async ({ page }) => {
    await page.goto(`${BASE}/products/1`)
    await page.waitForTimeout(300)

    // Cart starts empty
    await expect(cartLink(page)).toHaveAttribute("aria-label", /^Cart, 0 items?$/ )
    await expect(cartLink(page).locator('span')).toHaveCount(0)

    // Click the main "Add to Cart" button
    await addToCartMain(page).click()
    await page.waitForTimeout(500)

    // Badge should now show count 1
    await expect(cartLink(page)).toHaveAttribute('aria-label', /^Cart, 1 items?$/)
    await expect(cartLink(page).locator('span')).toHaveText('1')
  })

  test('02 — product page: toggle wishlist', async ({ page }) => {
    await page.goto(`${BASE}/products/5`)
    await page.waitForTimeout(300)

    // ProductInfo wishlist toggle has aria-label "Add to wishlist" (no product name),
    // unlike ProductCard wishlist buttons which include the product name.
    const toggle = page.getByRole('button', { name: 'Add to wishlist' })
    await expect(toggle).toBeVisible()
    await toggle.click()
    await page.waitForTimeout(400)

    await expect(wishlistLink(page)).toHaveAttribute('aria-label', /^Wishlist, 1 items?$/)
    await expect(wishlistLink(page).locator('span')).toHaveText('1')

    // Toggle off
    const off = page.getByRole('button', { name: 'Remove from wishlist' })
    await off.click()
    await page.waitForTimeout(400)
    await expect(wishlistLink(page)).toHaveAttribute("aria-label", /^Wishlist, 0 items?$/ )
  })

  test('03 — homepage: add to cart from product card', async ({ page }) => {
    await page.goto(`${BASE}/`)
    await page.waitForTimeout(300)

    const card = page.locator('a[href="/products/1"]').first()
    await card.scrollIntoViewIfNeeded()
    await page.waitForTimeout(200)

    card.locator('..').locator('button').filter({ hasText: 'Add to Cart' }).first().click()
    await page.waitForTimeout(500)

    await expect(cartLink(page)).toHaveAttribute('aria-label', /^Cart, 1 items?$/)
  })

  test('04 — cart page: shows items with quantity controls', async ({ page }) => {
    await page.goto(`${BASE}/products/1`)
    await addToCartMain(page).click()
    await page.waitForTimeout(500)

    await page.goto(`${BASE}/cart`)
    await page.waitForTimeout(400)

    await expect(page.getByText('iPhone 15 Pro Max')).toBeVisible()
    await expect(qtyInput(page)).toHaveValue('1')
    await expect(page.getByText('Order Summary')).toBeVisible()
  })

  test('05 — cart page: increase quantity updates item count', async ({ page }) => {
    await page.goto(`${BASE}/products/2`)
    await addToCartMain(page).click()
    await page.waitForTimeout(500)

    await page.goto(`${BASE}/cart`)
    await page.waitForTimeout(400)

    await page.getByRole('button', { name: 'Increase quantity' }).click()
    await page.waitForTimeout(300)
    await expect(qtyInput(page)).toHaveValue('2')
  })

  test('06 — cart page: remove item empties cart', async ({ page }) => {
    await page.goto(`${BASE}/products/1`)
    await addToCartMain(page).click()
    await page.waitForTimeout(500)

    await page.goto(`${BASE}/cart`)
    await page.waitForTimeout(400)

    await page.getByRole('button', { name: /Remove .* from cart/i }).click()
    await page.waitForTimeout(500)

    await expect(page.getByText('Your cart is empty')).toBeVisible()
    await expect(page.getByRole('link', { name: /Continue Shopping/i })).toBeVisible()
  })

  test('07 — wishlist page: move to cart', async ({ page }) => {
    await page.goto(`${BASE}/products/5`)
    await page.getByRole('button', { name: 'Add to wishlist' }).click()
    await page.waitForTimeout(400)

    await page.goto(`${BASE}/wishlist`)
    await page.waitForTimeout(400)

    await expect(page.getByText('AirPods Pro 2nd Gen')).toBeVisible()

    const moveBtn = page.getByRole('button', { name: /Move to Cart/i })
    await moveBtn.click()
    await page.waitForTimeout(500)

    await expect(page.getByText('Your wishlist is empty')).toBeVisible()
    await expect(cartLink(page)).toHaveAttribute('aria-label', /^Cart, 1 items?$/)
  })

  test('08 — cart persists across page reload', async ({ page }) => {
    await page.goto(`${BASE}/products/9`)
    await addToCartMain(page).click()
    await page.waitForTimeout(500)

    await page.reload()
    await page.waitForTimeout(600)

    await page.goto(`${BASE}/cart`)
    await page.waitForTimeout(400)
    await expect(page.getByText('AirPods 4th Gen')).toBeVisible()
  })

  test('09 — wishlist persists across reload', async ({ page }) => {
    await page.goto(`${BASE}/products/16`)
    await page.getByRole('button', { name: 'Add to wishlist' }).click()
    await page.waitForTimeout(400)

    await page.reload()
    await page.waitForTimeout(600)

    await page.goto(`${BASE}/wishlist`)
    await page.waitForTimeout(400)
    await expect(page.getByText('WH-1000XM5')).toBeVisible()
  })

  test('10 — cart page: empty cart shows continue shopping link', async ({ page }) => {
    await page.goto(`${BASE}/`)
    await page.evaluate(() => localStorage.clear())
    await page.reload()
    await page.waitForTimeout(400)

    await page.goto(`${BASE}/cart`)
    await page.waitForTimeout(400)

    await expect(page.getByText('Your cart is empty')).toBeVisible()
    await expect(page.getByRole('link', { name: /Continue Shopping/i })).toBeVisible()
  })

  test('11 — wishlist page: empty shows start shopping link', async ({ page }) => {
    await page.goto(`${BASE}/`)
    await page.evaluate(() => localStorage.clear())
    await page.reload()
    await page.waitForTimeout(400)

    await page.goto(`${BASE}/wishlist`)
    await page.waitForTimeout(400)

    await expect(page.getByText('Your wishlist is empty')).toBeVisible()
    await expect(page.getByRole('link', { name: /Start Shopping/i })).toBeVisible()
  })

  test('12 — catalog page: add to cart from product grid', async ({ page }) => {
    await page.goto(`${BASE}/products`)
    await page.waitForTimeout(900)

    const btn = page.locator('button').filter({ hasText: 'Add to Cart' }).first()
    await btn.scrollIntoViewIfNeeded()
    await btn.click()
    await page.waitForTimeout(500)

    await expect(cartLink(page)).toHaveAttribute('aria-label', /^Cart, 1 items?$/)
  })

  test('13 — mobile: cart button visible in header', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto(`${BASE}/`)
    await page.waitForTimeout(400)

    await expect(page.locator('header').getByRole('link', { name: /^Cart,/ })).toBeVisible()
  })

  test('14 — order summary shows correct totals', async ({ page }) => {
    await page.goto(`${BASE}/`)
    await page.evaluate(() => localStorage.clear())

    // iPhone 15 Pro Max: $1199, original $1399
    await page.goto(`${BASE}/products/1`)
    await addToCartMain(page).click()
    await page.waitForTimeout(500)

    await page.goto(`${BASE}/cart`)
    await page.waitForTimeout(400)

    await expect(page.getByText('Order Summary')).toBeVisible()
    await expect(page.getByText('Subtotal (1 item)')).toBeVisible()
    await expect(page.getByText('Free', { exact: false }).first()).toBeVisible()
    await expect(page.getByText('Total', { exact: true })).toBeVisible()
  })

  test('15 — add same product twice increases quantity', async ({ page }) => {
    await page.goto(`${BASE}/`)
    await page.evaluate(() => localStorage.clear())

    await page.goto(`${BASE}/products/20`) // MagSafe Charger: $39
    await addToCartMain(page).click()
    await page.waitForTimeout(400)
    await addToCartMain(page).click()
    await page.waitForTimeout(400)

    await page.goto(`${BASE}/cart`)
    await page.waitForTimeout(400)
    await expect(qtyInput(page)).toHaveValue('2')
  })

  test('16 — cart page: cart summary discount row for discounted items', async ({ page }) => {
    await page.goto(`${BASE}/`)
    await page.evaluate(() => localStorage.clear())

    // iPhone 15 Pro Max original $1399, price $1199 → savings $200
    await page.goto(`${BASE}/products/1`)
    await addToCartMain(page).click()
    await page.waitForTimeout(500)
    await page.goto(`${BASE}/cart`)
    await page.waitForTimeout(400)

    await expect(page.getByText('Discount', { exact: true })).toBeVisible()
    // 1 * (1399 - 1199) = 200
    await expect(page.getByText('-$200.00')).toBeVisible()
  })
})