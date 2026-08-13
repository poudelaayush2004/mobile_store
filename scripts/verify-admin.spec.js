import { test, expect } from '@playwright/test'

const BASE = 'http://localhost:5179'

test.describe('Phase 12: Admin Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE}/admin`)
    await page.waitForTimeout(400)
  })

  // ── Admin Layout ────────────────────────────────────────────────────
  test('01 — admin layout renders sidebar navigation and page title', async ({ page }) => {
    await expect(page.getByRole('main').getByRole('heading', { name: 'Dashboard' })).toBeVisible()
    await expect(page.getByLabel('Admin navigation')).toBeVisible()

    // Sidebar links
    const sidebar = page.getByTestId('admin-sidebar')
    await expect(sidebar.getByRole('link', { name: 'Dashboard' })).toBeVisible()
    await expect(sidebar.getByRole('link', { name: 'Products' })).toBeVisible()
    await expect(sidebar.getByRole('link', { name: 'Orders' })).toBeVisible()
    await expect(sidebar.getByRole('link', { name: 'Customers' })).toBeVisible()
  })

  test('02 — sidebar navigation navigates between pages', async ({ page }) => {
    const sidebar = page.getByTestId('admin-sidebar')

    // Dashboard link is active initially
    await expect(sidebar.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('aria-current', 'page')

    // Navigate to products
    await sidebar.getByRole('link', { name: 'Products' }).click()
    await page.waitForURL('**/admin/products')
    await expect(page.getByRole('main').getByRole('heading', { name: 'Products' })).toBeVisible()
    await expect(sidebar.getByRole('link', { name: 'Products' })).toHaveAttribute('aria-current', 'page')

    // Navigate to orders
    await sidebar.getByRole('link', { name: 'Orders' }).click()
    await page.waitForURL('**/admin/orders')
    await expect(page.getByRole('main').getByRole('heading', { name: 'Orders' })).toBeVisible()

    // Navigate to customers
    await sidebar.getByRole('link', { name: 'Customers' }).click()
    await page.waitForURL('**/admin/customers')
    await expect(page.getByRole('main').getByRole('heading', { name: 'Customers' })).toBeVisible()
  })

  test('03 — notifications panel opens and shows unread count', async ({ page }) => {
    // Notification bell with badge
    const bell = page.getByRole('button', { name: 'Notifications' })
    await expect(bell).toBeVisible()

    // Open panel
    await bell.click()
    await page.waitForTimeout(200)
    await expect(page.getByText('Notifications', { exact: true })).toBeVisible()
    await expect(page.getByText('New order received')).toBeVisible()

    // Mark all read
    await page.getByRole('button', { name: 'Mark all read' }).click()
    await page.waitForTimeout(200)
    // Badge count should disappear
    await expect(bell.locator('span').filter({ hasText: /^\d+$/ })).not.toBeVisible()
  })

  test('04 — user menu opens with profile and navigation links', async ({ page }) => {
    const userButton = page.getByRole('button', { name: 'User menu' })
    await expect(userButton).toBeVisible()

    // Open user menu
    await userButton.click()
    await page.waitForTimeout(200)

    await expect(page.getByText('admin@apstore.com')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Profile' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Settings' })).toBeVisible()

    // Back to Store navigates to home (scope to user menu to avoid sidebar duplicate)
    const userDropdown = userButton.locator('..')
    await expect(userDropdown.getByRole('link', { name: 'Back to Store' })).toBeVisible()
    await userDropdown.getByRole('link', { name: 'Back to Store' }).click()
    await page.waitForURL(`${BASE}/`)
  })

  // ── Dashboard ────────────────────────────────────────────────────────
  test('05 — dashboard shows stat cards with values', async ({ page }) => {
    await page.goto(`${BASE}/admin`)
    await page.waitForTimeout(400)

    await expect(page.getByText('Total Sales')).toBeVisible()
    await expect(page.getByText('$330,900')).toBeVisible()
    await expect(page.getByText('Total Orders')).toBeVisible()
    await expect(page.getByText('Total Products')).toBeVisible()
    await expect(page.getByText('Total Customers')).toBeVisible()
    // Chart section headings
    await expect(page.getByText('Sales Overview (6 months)')).toBeVisible()
    await expect(page.getByText('Orders by Status')).toBeVisible()
    await expect(page.getByText('Products by Category')).toBeVisible()
  })

  // ── Products ────────────────────────────────────────────────────────
  test('06 — products page renders table with product rows', async ({ page }) => {
    await page.goto(`${BASE}/admin/products`)
    await page.waitForTimeout(400)

    await expect(page.getByRole('main').getByRole('heading', { name: 'Products' })).toBeVisible()
    // Sample products visible
    await expect(page.getByText('iPhone 15 Pro Max')).toBeVisible()
    await expect(page.getByText('Galaxy S24 Ultra')).toBeVisible()
    await expect(page.getByText('AirPods Pro 2nd Gen')).toBeVisible()
    // Add Product button
    await expect(page.getByRole('link', { name: 'Add Product' })).toBeVisible()
  })

  test('07 — products page search filters the table', async ({ page }) => {
    await page.goto(`${BASE}/admin/products`)
    await page.waitForTimeout(400)

    await page.getByPlaceholder('Search by name, brand, SKU...').fill('iPhone')
    await page.waitForTimeout(300)

    await expect(page.getByText('iPhone 15 Pro Max')).toBeVisible()
    await expect(page.getByText('Galaxy S24 Ultra')).not.toBeVisible()
  })

  test('08 — products: edit link navigates to edit page', async ({ page }) => {
    await page.goto(`${BASE}/admin/products`)
    await page.waitForTimeout(400)

    await page.getByRole('link', { name: 'Edit product' }).first().click()
    await page.waitForURL('**/admin/products/*/edit')
    await page.waitForTimeout(400)

    await expect(page.getByRole('main').getByRole('heading', { name: 'Edit Product' })).toBeVisible()
  })

  test('09 — products: delete shows confirmation dialog', async ({ page }) => {
    await page.goto(`${BASE}/admin/products`)
    await page.waitForTimeout(400)

    await page.getByRole('button', { name: 'Delete product' }).first().click()
    await page.waitForTimeout(200)

    await expect(page.getByText('Delete product?')).toBeVisible()
    await page.getByRole('button', { name: 'Cancel' }).click()
    await page.waitForTimeout(200)
    await expect(page.getByText('Delete product?')).not.toBeVisible()
  })

  // ── Add Product ─────────────────────────────────────────────────────
  test('10 — add product page renders form with all fields', async ({ page }) => {
    await page.goto(`${BASE}/admin/products/add`)
    await page.waitForTimeout(400)

    await expect(page.getByRole('main').getByRole('heading', { name: 'Add Product' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Basic Information' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Pricing & Inventory' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Details' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Product Image' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Featured Product' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Create Product' })).toBeVisible()
  })

  test('11 — add product form validates on submit', async ({ page }) => {
    await page.goto(`${BASE}/admin/products/add`)
    await page.waitForTimeout(400)

    await page.getByRole('button', { name: 'Create Product' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('Name must be at least 2 characters')).toBeVisible()
    await expect(page.getByText('Brand is required')).toBeVisible()
    await expect(page.getByText('Price must be greater than 0')).toBeVisible()
    await expect(page.getByText('Description must be at least 10 characters')).toBeVisible()
  })

  test('12 — add product form submits successfully with valid data', async ({ page }) => {
    await page.goto(`${BASE}/admin/products/add`)
    await page.waitForTimeout(400)

    await page.getByPlaceholder('e.g. iPhone 15 Pro Max').fill('Test Product Pro')
    await page.getByPlaceholder('e.g. Apple').fill('Apple')
    await page.getByRole('combobox').selectOption('smartphones')
    await page.getByPlaceholder('0.00').fill('99.99')
    await page.getByPlaceholder('0', { exact: true }).first().fill('10')
    await page.getByPlaceholder('Describe the product features, specifications, and benefits...').fill(
      'This is a test product with a detailed description that is definitely long enough.'
    )
    await page.getByRole('button', { name: 'Create Product' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('Created')).toBeVisible()
  })

  // ── Edit Product ────────────────────────────────────────────────────
  test('13 — edit product page pre-fills form values', async ({ page }) => {
    await page.goto(`${BASE}/admin/products/1/edit`)
    await page.waitForTimeout(400)

    await expect(page.getByRole('main').getByRole('heading', { name: 'Edit Product' })).toBeVisible()
    await expect(page.getByPlaceholder('e.g. iPhone 15 Pro Max')).toHaveValue('iPhone 15 Pro Max')
    await expect(page.getByPlaceholder('e.g. Apple')).toHaveValue('Apple')
    await expect(page.getByRole('button', { name: 'Update Product' })).toBeVisible()
  })

  test('14 — edit product with invalid ID shows not found', async ({ page }) => {
    await page.goto(`${BASE}/admin/products/999/edit`)
    await page.waitForTimeout(400)

    await expect(page.getByText('Product not found')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Back to Products' })).toBeVisible()
  })

  // ── Orders ──────────────────────────────────────────────────────────
  test('15 — orders page renders tables with status badges', async ({ page }) => {
    await page.goto(`${BASE}/admin/orders`)
    await page.waitForTimeout(400)

    await expect(page.getByRole('main').getByRole('heading', { name: 'Orders' })).toBeVisible()
    await expect(page.getByText('AP-845291-2031')).toBeVisible()
    await expect(page.getByText('John Doe').first()).toBeVisible()
    // Status badge
    await expect(page.getByText('Delivered', { exact: true }).first()).toBeVisible()
  })

  test('16 — orders: view button opens detail modal', async ({ page }) => {
    await page.goto(`${BASE}/admin/orders`)
    await page.waitForTimeout(400)

    await page.getByRole('button', { name: 'View order AP-845291-2031' }).click()
    await page.waitForTimeout(200)

    await expect(page.getByText('Order AP-845291-2031')).toBeVisible()
    await expect(page.getByRole('dialog').getByText('john@example.com')).toBeVisible()

    // Close modal
    await page.getByRole('button', { name: 'Close order details' }).click()
    await page.waitForTimeout(200)
    await expect(page.getByText('Order AP-845291-2031')).not.toBeVisible()
  })

  // ── Customers ───────────────────────────────────────────────────────
  test('17 — customers page renders table with customer data', async ({ page }) => {
    await page.goto(`${BASE}/admin/customers`)
    await page.waitForTimeout(400)

    await expect(page.getByRole('main').getByRole('heading', { name: 'Customers' })).toBeVisible()
    await expect(page.getByText('John Doe')).toBeVisible()
    await expect(page.getByText('sita@example.com')).toBeVisible()
    await expect(page.getByText('$1706.00')).toBeVisible()
    // Status badges
    await expect(page.getByText('Active', { exact: true }).first()).toBeVisible()
  })

  // ── Mobile Responsive ───────────────────────────────────────────────
  test('18 — mobile viewport: hamburger opens sidebar overlay', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto(`${BASE}/admin`)
    await page.waitForTimeout(400)

    // Sidebar hidden on mobile
    const sidebar = page.getByTestId('admin-sidebar')
    await expect(sidebar).not.toBeVisible()

    // Open via hamburger
    await page.getByRole('button', { name: 'Open sidebar' }).click()
    await page.waitForTimeout(300)
    await expect(sidebar).toBeVisible()

    // Navigate to products through sidebar
    await sidebar.getByRole('link', { name: 'Products' }).click()
    await page.waitForURL('**/admin/products')
    await expect(page.getByRole('main').getByRole('heading', { name: 'Products' })).toBeVisible()
  })
})