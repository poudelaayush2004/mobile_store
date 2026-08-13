import { test, expect } from '@playwright/test'

const BASE = 'http://localhost:5173'

test.describe('Phase 11: Customer Account', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE}/`)
    await page.evaluate(() => localStorage.clear())
    await page.reload()
    await page.waitForTimeout(300)
  })

  // ── Profile ─────────────────────────────────────────────────────────
  test('01 — profile page renders with sidebar and default values', async ({ page }) => {
    await page.goto(`${BASE}/profile`)
    await page.waitForTimeout(400)

    await expect(page.getByRole('heading', { name: 'My Profile' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Personal Information' })).toBeVisible()
    await expect(page.getByLabel('Account navigation')).toBeVisible()

    // Default values loaded from account store
    await expect(page.getByPlaceholder('Jane', { exact: true })).toHaveValue('John')
    await expect(page.getByPlaceholder('Doe', { exact: true })).toHaveValue('Doe')
    await expect(page.getByPlaceholder('jane@example.com', { exact: true })).toHaveValue('john@example.com')
    await expect(page.getByPlaceholder('+977 98XXXXXXXX', { exact: true })).toHaveValue('+977 9801234567')
  })

  test('02 — profile: validates on submit', async ({ page }) => {
    await page.goto(`${BASE}/profile`)
    await page.waitForTimeout(400)

    // Clear first name to trigger error
    await page.getByPlaceholder('Jane', { exact: true }).clear()
    await page.getByRole('button', { name: 'Save Changes' }).click()
    await page.waitForTimeout(200)

    await expect(page.getByText('Must be at least 2 characters').first()).toBeVisible()
  })

  test('03 — profile: edit name and save persists after reload', async ({ page }) => {
    await page.goto(`${BASE}/profile`)
    await page.waitForTimeout(400)

    await page.getByPlaceholder('Jane', { exact: true }).clear()
    await page.getByPlaceholder('Jane', { exact: true }).fill('Jane')
    await page.getByRole('button', { name: 'Save Changes' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('Saved')).toBeVisible()

    // Reload — value should persist from the store
    await page.reload()
    await page.waitForTimeout(400)
    await expect(page.getByPlaceholder('Jane', { exact: true })).toHaveValue('Jane')
  })

  // ── Orders ──────────────────────────────────────────────────────────
  test('04 — orders page renders list of orders with filter tabs', async ({ page }) => {
    await page.goto(`${BASE}/orders`)
    await page.waitForTimeout(400)

    await expect(page.getByRole('heading', { name: 'My Orders' })).toBeVisible()

    // Filter tabs present
    await expect(page.getByRole('tab', { name: 'All Orders' })).toBeVisible()
    await expect(page.getByRole('tab', { name: 'Processing' })).toBeVisible()
    await expect(page.getByRole('tab', { name: 'Shipped' })).toBeVisible()
    await expect(page.getByRole('tab', { name: 'Delivered' })).toBeVisible()
    await expect(page.getByRole('tab', { name: 'Cancelled' })).toBeVisible()

    // Order cards present
    await expect(page.getByText('AP-845291-2031')).toBeVisible()
    await expect(page.getByText('AP-739102-5817')).toBeVisible()
    await expect(page.getByText('AP-610438-9264')).toBeVisible()
    await expect(page.getByText('AP-502874-3198')).toBeVisible()
    await expect(page.getByText('AP-398201-7546')).toBeVisible()
  })

  test('05 — orders: filter tabs reduce visible orders', async ({ page }) => {
    await page.goto(`${BASE}/orders`)
    await page.waitForTimeout(400)

    await page.getByRole('tab', { name: 'Delivered' }).click()
    await page.waitForTimeout(200)

    // Only 2 delivered orders
    await expect(page.getByText('AP-845291-2031')).toBeVisible()
    await expect(page.getByText('AP-398201-7546')).toBeVisible()
    // Shipped order should not be visible
    await expect(page.getByText('AP-739102-5817')).not.toBeVisible()
  })

  test('06 — orders: click card navigates to order details', async ({ page }) => {
    await page.goto(`${BASE}/orders`)
    await page.waitForTimeout(400)

    await page.getByText('AP-845291-2031').click()
    await page.waitForURL('**/orders/AP-845291-2031', { timeout: 10000 })
    await page.waitForTimeout(400)

    await expect(page.getByRole('heading', { name: 'Order AP-845291-2031' })).toBeVisible()
    await expect(page.getByText('Order Items')).toBeVisible()
    await expect(page.getByText('Shipping Address')).toBeVisible()
    await expect(page.getByText('Payment & Delivery')).toBeVisible()
  })

  // ── Order Details ───────────────────────────────────────────────────
  test('07 — order details: delivered order shows timeline with all steps done', async ({ page }) => {
    await page.goto(`${BASE}/orders/AP-845291-2031`)
    await page.waitForTimeout(400)

    // Status badge (the first "Delivered" element) - exact match on span badge
    await expect(page.getByText('Delivered', { exact: true }).first()).toBeVisible()
    // Timeline present
    await expect(page.getByLabel('Order status timeline')).toBeVisible()
    // Items
    await expect(page.getByText('iPhone 15 Pro Max')).toBeVisible()
    await expect(page.getByText('AirPods Pro 2nd Gen')).toBeVisible()
    // Back link
    await expect(page.getByText('Back to Orders')).toBeVisible()
  })

  test('08 — order details: cancelled order shows cancellation notice', async ({ page }) => {
    await page.goto(`${BASE}/orders/AP-502874-3198`)
    await page.waitForTimeout(400)

    await expect(page.getByText('This order has been cancelled')).toBeVisible()
    await expect(page.getByText('AP-502874-3198')).toBeVisible()
  })

  test('09 — order details: back to orders link works', async ({ page }) => {
    await page.goto(`${BASE}/orders/AP-610438-9264`)
    await page.waitForTimeout(400)

    await page.getByText('Back to Orders').click()
    await page.waitForTimeout(400)
    await expect(page).toHaveURL(`${BASE}/orders`)
  })

  test('10 — orders/:id with invalid ID shows not found', async ({ page }) => {
    await page.goto(`${BASE}/orders/NONEXISTENT-9999`)
    await page.waitForTimeout(400)

    await expect(page.getByText('Order not found')).toBeVisible()
    await expect(page.getByText('NONEXISTENT-9999')).toBeVisible()
    await expect(page.getByRole('link', { name: 'View All Orders' })).toBeVisible()
  })

  // ── Addresses ───────────────────────────────────────────────────────
  test('11 — addresses page renders saved addresses with default badge', async ({ page }) => {
    await page.goto(`${BASE}/addresses`)
    await page.waitForTimeout(400)

    await expect(page.getByRole('heading', { name: 'My Addresses' })).toBeVisible()
    // Address labels are in main content area
    await expect(page.getByRole('main').getByText('Home', { exact: true })).toBeVisible()
    await expect(page.getByRole('main').getByText('Office', { exact: true })).toBeVisible()
    await expect(page.getByText('Default', { exact: true }).first()).toBeVisible()
    await expect(page.getByRole('button', { name: 'Add Address' })).toBeVisible()
  })

  test('12 — addresses: add address form validates and saves', async ({ page }) => {
    await page.goto(`${BASE}/addresses`)
    await page.waitForTimeout(400)

    await page.getByRole('button', { name: 'Add Address' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByRole('heading', { name: 'Add New Address' })).toBeVisible()

    // Submit empty → validation errors
    await page.getByRole('button', { name: 'Save Address' }).click()
    await page.waitForTimeout(200)
    await expect(page.getByText('Must be at least 2 characters').first()).toBeVisible()

    // Fill and save
    await page.getByPlaceholder('Home, Office, etc.', { exact: true }).fill('Gym')
    await page.getByPlaceholder('Jane', { exact: true }).fill('John')
    await page.getByPlaceholder('Doe', { exact: true }).fill('Doe')
    await page.getByPlaceholder('House No, Street, Area', { exact: true }).fill('Lazimpat-5')
    await page.getByPlaceholder('Kathmandu', { exact: true }).fill('Kathmandu')
    await page.getByRole('combobox').first().selectOption('Bagmati')
    await page.getByPlaceholder('44600', { exact: true }).fill('44600')
    // Use the phone input in the form specifically
    await page.locator('input[type="tel"]').fill('+9779801234567')

    await page.getByRole('button', { name: 'Save Address' }).click()
    // Wait for form to close and list to re-render
    await page.waitForTimeout(1200)

    // New address card should appear in main content - scroll if needed
    const gym = page.getByRole('main').getByText('Gym', { exact: true })
    await expect(gym).toBeVisible()
    await expect(page.getByRole('main').getByText('Lazimpat-5')).toBeVisible()
  })

  test('13 — addresses: edit address updates card', async ({ page }) => {
    await page.goto(`${BASE}/addresses`)
    await page.waitForTimeout(400)

    // Click Edit on the Office card
    await page.getByRole('button', { name: 'Edit' }).first().click()
    await page.waitForTimeout(300)

    await expect(page.getByRole('heading', { name: 'Edit Address' })).toBeVisible()

    // Clear label and change it
    await page.getByPlaceholder('Home, Office, etc.', { exact: true }).clear()
    await page.getByPlaceholder('Home, Office, etc.', { exact: true }).fill('Work')

    // In edit mode the button reads "Update Address"
    await page.getByRole('button', { name: 'Update Address' }).click()
    await page.waitForTimeout(800)

    // "Work" should now appear (replacing the original label) in main content
    await expect(page.getByRole('main').getByText('Work', { exact: true })).toBeVisible()
  })

  test('14 — addresses: delete address removes it after confirmation', async ({ page }) => {
    await page.goto(`${BASE}/addresses`)
    await page.waitForTimeout(400)

    // Click Delete on the second card (Office — first non-default)
    const deleteButtons = page.getByRole('button', { name: 'Delete' })
    await deleteButtons.last().click()
    await page.waitForTimeout(200)

    // Confirm dialog
    await expect(page.getByText('Delete address?')).toBeVisible()
    await page.getByRole('button', { name: 'Delete' }).last().click()
    await page.waitForTimeout(300)

    // Only 1 card left
    await expect(page.getByText('Saved Addresses (1)')).toBeVisible()
  })

  // ── Settings ────────────────────────────────────────────────────────
  test('15 — settings page renders all sections', async ({ page }) => {
    await page.goto(`${BASE}/settings`)
    await page.waitForTimeout(400)

    await expect(page.getByRole('heading', { name: 'Account Settings' })).toBeVisible()
    // Section headings - use heading role to avoid matching subtitle/button text
    await expect(page.getByRole('heading', { name: 'Preferences' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Change Password' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Payment Methods' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Danger Zone' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Update Password' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Delete Account' })).toBeVisible()
  })

  test('16 — settings: change password validates', async ({ page }) => {
    await page.goto(`${BASE}/settings`)
    await page.waitForTimeout(400)

    // Submit without filling anything
    await page.getByRole('button', { name: 'Update Password' }).click()
    await page.waitForTimeout(200)

    await expect(page.getByText('Please fill in all password fields')).toBeVisible()

    // Fill mismatched passwords
    const passwordInputs = page.locator('input[type="password"]')
    await passwordInputs.nth(0).fill('password123')
    await passwordInputs.nth(1).fill('newpassword')
    await passwordInputs.nth(2).fill('differentpassword')
    await page.getByRole('button', { name: 'Update Password' }).click()
    await page.waitForTimeout(200)

    await expect(page.getByText('Passwords do not match')).toBeVisible()
  })

  test('17 — settings: change password with valid inputs shows success', async ({ page }) => {
    await page.goto(`${BASE}/settings`)
    await page.waitForTimeout(400)

    const passwordInputs = page.locator('input[type="password"]')
    await passwordInputs.nth(0).fill('oldpass123')
    await passwordInputs.nth(1).fill('newpass123')
    await passwordInputs.nth(2).fill('newpass123')
    await page.getByRole('button', { name: 'Update Password' }).click()
    await page.waitForTimeout(200)

    await expect(page.getByText('Password updated successfully')).toBeVisible()
  })

  // ── Sidebar navigation ──────────────────────────────────────────────
  test('18 — sidebar navigation: links work and active state updates', async ({ page }) => {
    await page.goto(`${BASE}/profile`)
    await page.waitForTimeout(400)

    const sidebar = page.getByLabel('Account navigation')

    // Profile link is active
    await expect(sidebar.getByRole('link', { name: 'Profile' })).toHaveAttribute('aria-current', 'page')

    // Navigate to orders
    await sidebar.getByRole('link', { name: 'Orders' }).click()
    await page.waitForTimeout(400)
    await expect(page).toHaveURL(`${BASE}/orders`)
    await expect(page.getByLabel('Account navigation').getByRole('link', { name: 'Orders' })).toHaveAttribute('aria-current', 'page')

    // Navigate to addresses
    await page.getByLabel('Account navigation').getByRole('link', { name: 'Addresses' }).click()
    await page.waitForTimeout(400)
    await expect(page).toHaveURL(`${BASE}/addresses`)

    // Navigate to settings
    await page.getByLabel('Account navigation').getByRole('link', { name: 'Settings' }).click()
    await page.waitForTimeout(400)
    await expect(page).toHaveURL(`${BASE}/settings`)
  })

  test('19 — mobile viewport: account pages render correctly', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto(`${BASE}/profile`)
    await page.waitForTimeout(400)

    await expect(page.getByRole('heading', { name: 'My Profile' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Personal Information' })).toBeVisible()
    await expect(page.getByLabel('Account navigation')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Save Changes' })).toBeVisible()
  })
})