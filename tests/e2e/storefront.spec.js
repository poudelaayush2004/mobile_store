import { expect, test } from '@playwright/test'

async function signInAsAdmin(page) {
  await page.goto('/login')
  await page.getByLabel('Email address').fill('admin@apstore.com')
  await page.getByLabel('Password', { exact: true }).fill('demo-password')
  await page.getByRole('button', { name: /sign in/i }).click()
  await expect(page).toHaveURL('/')
}

test('shows login validation feedback', async ({ page }) => {
  await page.goto('/login')
  await page.getByRole('button', { name: /sign in/i }).click()
  await expect(page.getByText('Enter a valid email address')).toBeVisible()
})

test('admin can navigate the dashboard', async ({ page }) => {
  await signInAsAdmin(page)
  await page.goto('/admin')

  const navigation = page.getByLabel('Admin navigation')
  await expect(navigation.getByRole('link', { name: 'Dashboard' })).toBeVisible()
  await navigation.getByRole('link', { name: 'Products' }).click()

  await expect(page).toHaveURL('/admin/products')
  await expect(page.getByRole('main').getByRole('heading', { name: 'Products' })).toBeVisible()
})

test('product deletion requires confirmation and supports Escape', async ({ page }) => {
  await signInAsAdmin(page)
  await page.goto('/admin/products')

  const productName = page.getByText('iPhone 15 Pro Max').first()
  await page.getByRole('button', { name: 'Delete product' }).first().click()
  await expect(page.getByRole('dialog', { name: 'Delete product?' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: 'Delete product?' })).not.toBeVisible()
  await expect(productName).toBeVisible()

  await page.getByRole('button', { name: 'Delete product' }).first().click()
  await page.getByRole('button', { name: 'Cancel' }).click()
  await expect(productName).toBeVisible()

  await page.getByRole('button', { name: 'Delete product' }).first().click()
  await page.getByRole('button', { name: 'Delete', exact: true }).click()
  await expect(page.getByText('Product deleted successfully.')).toBeVisible()
  await expect(productName).not.toBeVisible()
})

test('roles settings persist saved permissions', async ({ page }) => {
  await signInAsAdmin(page)
  await page.goto('/admin/settings/roles')

  const permission = page.getByLabel('Add Products')
  await expect(permission).toBeChecked()
  await permission.uncheck()
  await page.getByRole('button', { name: 'Save changes' }).click()
  await expect(page.getByText('Permissions saved.')).toBeVisible()

  await page.reload()
  await expect(page.getByLabel('Add Products')).not.toBeChecked()
})

test('mobile menu opens and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  await expect(page.getByRole('dialog', { name: 'Mobile menu' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: 'Mobile menu' })).not.toBeVisible()
})

test('checkout is reachable after adding an item to the cart', async ({ page }) => {
  await signInAsAdmin(page)
  await page.goto('/products/1')
  await page.getByRole('button', { name: 'Add to Cart', exact: true }).first().click()
  await page.goto('/checkout')

  await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible()
  await expect(page.getByLabel('Checkout progress')).toBeVisible()
})
