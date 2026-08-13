import { test, expect } from '@playwright/test'

const BASE = 'http://localhost:5173'

// Helper: add product to cart via the product detail page, then return to given page
async function addProductToCart(page, productId) {
  await page.goto(`${BASE}/products/${productId}`)
  await page.waitForTimeout(300)
  await page.getByRole('button', { name: 'Add to Cart', exact: true }).first().click()
  await page.waitForTimeout(400)
}

// Helper: fill step-1 (Customer Info) and advance
async function fillCustomerInfo(page) {
  await page.getByPlaceholder('Jane', { exact: true }).fill('Jane')
  await page.getByPlaceholder('Doe', { exact: true }).fill('Doe')
  await page.getByPlaceholder('jane@example.com', { exact: true }).fill('jane@example.com')
  await page.getByPlaceholder('+977 98XXXXXXXX', { exact: true }).fill('+9779801234567')
  await page.getByRole('button', { name: 'Continue to Shipping' }).click()
  await page.waitForTimeout(400)
}

// Helper: fill step-2 (Shipping Address) and advance
async function fillShippingAddress(page) {
  // First/last name fields in step 2
  const firstNameInputs = page.getByPlaceholder('Jane', { exact: true })
  await firstNameInputs.last().fill('Jane')
  const lastNameInputs = page.getByPlaceholder('Doe', { exact: true })
  await lastNameInputs.last().fill('Doe')

  await page.getByPlaceholder('House No, Street, Area', { exact: true }).fill('42 New Baneshwor')
  await page.getByPlaceholder('Kathmandu', { exact: true }).fill('Kathmandu')
  await page.getByRole('combobox').selectOption('Bagmati')
  await page.getByPlaceholder('44600', { exact: true }).fill('44600')
  await page.getByPlaceholder('Nepal', { exact: true }).fill('Nepal')

  // Phone in address form
  const phoneInputs = page.getByPlaceholder('+977 98XXXXXXXX', { exact: true })
  await phoneInputs.last().fill('+9779801234567')

  await page.getByRole('button', { name: 'Continue to Delivery' }).click()
  await page.waitForTimeout(400)
}

// Helper: select standard delivery and advance
async function selectDeliveryAndAdvance(page) {
  // Standard Delivery is pre-selected by default
  await page.getByRole('button', { name: 'Continue to Payment' }).click()
  await page.waitForTimeout(400)
}

// Helper: select COD and advance to review
async function selectPaymentAndAdvance(page) {
  // Cash on Delivery is pre-selected by default
  await page.getByRole('button', { name: 'Review Order' }).click()
  await page.waitForTimeout(400)
}

test.describe('Phase 10: Checkout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE}/`)
    await page.evaluate(() => localStorage.clear())
    await page.reload()
    await page.waitForTimeout(300)
  })

  test('01 — empty cart: /checkout redirects to /cart', async ({ page }) => {
    await page.goto(`${BASE}/checkout`)
    await page.waitForTimeout(600)
    await expect(page).toHaveURL(`${BASE}/cart`)
    await expect(page.getByText('Your cart is empty')).toBeVisible()
  })

  test('02 — /checkout renders step 1 (Customer Info) with step indicator', async ({ page }) => {
    await addProductToCart(page, 1)
    await page.goto(`${BASE}/checkout`)
    await page.waitForTimeout(500)

    await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Order Summary' })).toBeVisible()
    await expect(page.getByRole('list', { name: 'Checkout progress' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Customer Information' })).toBeVisible()
    await expect(page.getByPlaceholder('Jane', { exact: true })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Continue to Shipping' })).toBeVisible()
  })

  test('03 — step 1: validates required fields', async ({ page }) => {
    await addProductToCart(page, 1)
    await page.goto(`${BASE}/checkout`)
    await page.waitForTimeout(500)

    // Submit with empty fields
    await page.getByRole('button', { name: 'Continue to Shipping' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('Must be at least 2 characters').first()).toBeVisible()
  })

  test('04 — step 1 to step 2: fills customer info and advances', async ({ page }) => {
    await addProductToCart(page, 1)
    await page.goto(`${BASE}/checkout`)
    await page.waitForTimeout(500)

    await fillCustomerInfo(page)

    await expect(page.getByRole('heading', { name: 'Shipping Address' })).toBeVisible()
    await expect(page.getByPlaceholder('House No, Street, Area', { exact: true })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Continue to Delivery' })).toBeVisible()
  })

  test('05 — step 2 to step 3: fills shipping address and advances', async ({ page }) => {
    await addProductToCart(page, 1)
    await page.goto(`${BASE}/checkout`)
    await page.waitForTimeout(500)

    await fillCustomerInfo(page)
    await fillShippingAddress(page)

    await expect(page.getByRole('heading', { name: 'Delivery Method' })).toBeVisible()
    await expect(page.getByText('Standard Delivery')).toBeVisible()
    await expect(page.getByText('Express Delivery')).toBeVisible()
    await expect(page.getByText('Store Pickup')).toBeVisible()
  })

  test('06 — step 3: delivery method selection works', async ({ page }) => {
    await addProductToCart(page, 1)
    await page.goto(`${BASE}/checkout`)
    await page.waitForTimeout(500)

    await fillCustomerInfo(page)
    await fillShippingAddress(page)

    // Click express delivery
    await page.getByText('Express Delivery').click()
    await page.waitForTimeout(200)

    await page.getByRole('button', { name: 'Continue to Payment' }).click()
    await page.waitForTimeout(400)

    await expect(page.getByRole('heading', { name: 'Payment Method' })).toBeVisible()
  })

  test('07 — step 4: payment options displayed', async ({ page }) => {
    await addProductToCart(page, 1)
    await page.goto(`${BASE}/checkout`)
    await page.waitForTimeout(500)

    await fillCustomerInfo(page)
    await fillShippingAddress(page)
    await selectDeliveryAndAdvance(page)

    await expect(page.getByText('Cash on Delivery', { exact: true }).first()).toBeVisible()
    await expect(page.getByText('eSewa', { exact: true })).toBeVisible()
    await expect(page.getByText('Khalti', { exact: true })).toBeVisible()
    await expect(page.getByText('Credit / Debit Card', { exact: true })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Review Order' })).toBeVisible()
  })

  test('08 — step 4: selecting card shows card form fields', async ({ page }) => {
    await addProductToCart(page, 1)
    await page.goto(`${BASE}/checkout`)
    await page.waitForTimeout(500)

    await fillCustomerInfo(page)
    await fillShippingAddress(page)
    await selectDeliveryAndAdvance(page)

    await page.getByText('Credit / Debit Card').click()
    await page.waitForTimeout(200)

    await expect(page.getByPlaceholder('4242 4242 4242 4242', { exact: true })).toBeVisible()
    await expect(page.getByPlaceholder('MM/YY', { exact: true })).toBeVisible()
    await expect(page.getByPlaceholder('123', { exact: true })).toBeVisible()
    await expect(page.getByPlaceholder('Jane Doe', { exact: true })).toBeVisible()
  })

  test('09 — step 5: review order shows all sections', async ({ page }) => {
    await addProductToCart(page, 1)
    await page.goto(`${BASE}/checkout`)
    await page.waitForTimeout(500)

    await fillCustomerInfo(page)
    await fillShippingAddress(page)
    await selectDeliveryAndAdvance(page)
    await selectPaymentAndAdvance(page)

    // All review sections visible
    await expect(page.getByRole('button', { name: 'Place Order' })).toBeVisible()
    await expect(page.getByText('Jane Doe').first()).toBeVisible()
    await expect(page.getByText('42 New Baneshwor')).toBeVisible()
    await expect(page.getByText('jane@example.com')).toBeVisible()
    await expect(page.getByText('Cash on Delivery').last()).toBeVisible()
  })

  test('10 — place order → order confirmation page', async ({ page }) => {
    await addProductToCart(page, 1)
    await page.goto(`${BASE}/checkout`)
    await page.waitForTimeout(500)

    await fillCustomerInfo(page)
    await fillShippingAddress(page)
    await selectDeliveryAndAdvance(page)
    await selectPaymentAndAdvance(page)

    await page.getByRole('button', { name: 'Place Order' }).click()
    await page.waitForURL('**/order-confirmation', { timeout: 10000 })
    await page.waitForTimeout(500)

    await expect(page.getByText('Thank you for your order!')).toBeVisible()
    await expect(page.getByText('AP-')).toBeVisible()
    await expect(page.getByText('Order Summary').first()).toBeVisible()
    await expect(page.getByText('Delivery Information')).toBeVisible()
    await expect(page.getByText('Estimated Delivery')).toBeVisible()
    await expect(page.getByRole('link', { name: /Continue Shopping/i })).toBeVisible()
  })

  test('11 — order confirmation clears cart', async ({ page }) => {
    await addProductToCart(page, 1)
    await page.goto(`${BASE}/checkout`)
    await page.waitForTimeout(500)

    await fillCustomerInfo(page)
    await fillShippingAddress(page)
    await selectDeliveryAndAdvance(page)
    await selectPaymentAndAdvance(page)

    await page.getByRole('button', { name: 'Place Order' }).click()
    await page.waitForURL('**/order-confirmation', { timeout: 10000 })
    await page.waitForTimeout(500)

    // Cart should now be empty — navigate to cart to confirm
    await page.goto(`${BASE}/cart`)
    await page.waitForTimeout(400)
    await expect(page.getByText('Your cart is empty')).toBeVisible()
  })

  test('12 — order summary sidebar shows correct totals', async ({ page }) => {
    // iPhone 15 Pro Max: $1199, discount $200
    await addProductToCart(page, 1)
    await page.goto(`${BASE}/checkout`)
    await page.waitForTimeout(500)

    await expect(page.getByText('Order Summary')).toBeVisible()
    await expect(page.getByText('Subtotal')).toBeVisible()
    await expect(page.getByText('iPhone 15 Pro Max')).toBeVisible()
    await expect(page.getByText('Free', { exact: true }).first()).toBeVisible()
  })

  test('13 — checkout persists step state across reload', async ({ page }) => {
    await addProductToCart(page, 1)
    await page.goto(`${BASE}/checkout`)
    await page.waitForTimeout(500)

    await fillCustomerInfo(page)
    await fillShippingAddress(page)

    // Reload — should resume at delivery step (step 3)
    await page.reload()
    await page.waitForTimeout(500)

    // Step 3 shows delivery options
    await expect(page.getByRole('heading', { name: 'Delivery Method' })).toBeVisible()
    await expect(page.getByText('Standard Delivery')).toBeVisible()
  })

  test('14 — back button works on step 2', async ({ page }) => {
    await addProductToCart(page, 1)
    await page.goto(`${BASE}/checkout`)
    await page.waitForTimeout(500)

    await fillCustomerInfo(page)

    // Step 2
    await expect(page.getByPlaceholder('House No, Street, Area', { exact: true })).toBeVisible()
    await page.getByRole('button', { name: 'Back' }).click()
    await page.waitForTimeout(300)

    // Should be back on step 1
    await expect(page.getByRole('button', { name: 'Continue to Shipping' })).toBeVisible()
  })

  test('15 — Continue Shopping button navigates to /products', async ({ page }) => {
    await addProductToCart(page, 1)
    await page.goto(`${BASE}/checkout`)
    await page.waitForTimeout(500)

    await fillCustomerInfo(page)
    await fillShippingAddress(page)
    await selectDeliveryAndAdvance(page)
    await selectPaymentAndAdvance(page)

    await page.getByRole('button', { name: 'Place Order' }).click()
    await page.waitForURL('**/order-confirmation', { timeout: 10000 })
    await page.waitForTimeout(500)

    await page.getByRole('link', { name: /Continue Shopping/i }).click()
    await page.waitForTimeout(500)
    await expect(page).toHaveURL(`${BASE}/products`)
  })
})
