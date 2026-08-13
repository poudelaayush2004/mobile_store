import { test, expect } from '@playwright/test'

const BASE = 'http://localhost:5177'

test.describe('Phase 9: Authentication UI', () => {
  test('01 — login page renders with correct elements', async ({ page }) => {
    await page.goto(`${BASE}/login`)
    await page.waitForTimeout(400)

    // Title and heading
    await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible()
    await expect(page.getByText('Sign in to your account to continue')).toBeVisible()

    // Form fields
    await expect(page.getByLabel('Email address')).toBeVisible()
    await expect(page.getByLabel('Password', { exact: true })).toBeVisible()
    await expect(page.getByLabel('Remember me')).toBeVisible()

    // Links
    await expect(page.getByRole('link', { name: 'Forgot password?' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Create one' })).toBeVisible()

    // Button
    await expect(page.getByRole('button', { name: /Sign in/ })).toBeVisible()

    // Brand
    await expect(page.getByText('AP Store')).toBeVisible()
  })

  test('02 — login page shows validation errors on empty submit', async ({ page }) => {
    await page.goto(`${BASE}/login`)
    await page.waitForTimeout(400)

    // Submit with empty fields
    await page.getByRole('button', { name: /Sign in/ }).click()
    await page.waitForTimeout(300)

    // Validation messages
    await expect(page.getByText('Enter a valid email address')).toBeVisible()
  })

  test('03 — login page shows validation error for invalid email', async ({ page }) => {
    await page.goto(`${BASE}/login`)
    await page.waitForTimeout(400)

    await page.getByLabel('Email address').fill('not-an-email')
    await page.getByLabel('Email address').blur()
    await page.waitForTimeout(200)

    await expect(page.getByText('Enter a valid email address')).toBeVisible()
  })

  test('04 — login page: password field toggles visibility', async ({ page }) => {
    await page.goto(`${BASE}/login`)
    await page.waitForTimeout(400)

    const passwordField = page.getByLabel('Password', { exact: true })
    await expect(passwordField).toHaveAttribute('type', 'password')

    await page.getByRole('button', { name: 'Show password' }).click()
    await expect(passwordField).toHaveAttribute('type', 'text')

    await page.getByRole('button', { name: 'Hide password' }).click()
    await expect(passwordField).toHaveAttribute('type', 'password')
  })

  test('05 — login page: successful login navigates to home', async ({ page }) => {
    await page.goto(`${BASE}/login`)
    await page.waitForTimeout(400)

    await page.getByLabel('Email address').fill('test@example.com')
    await page.getByLabel('Password', { exact: true }).fill('password123')
    await page.getByRole('button', { name: /Sign in/ }).click()
    await page.waitForTimeout(1200) // simulated API delay

    // Should navigate to home
    await expect(page).toHaveURL(`${BASE}/`)
  })

  test('06 — login page: "forgot password" link works', async ({ page }) => {
    await page.goto(`${BASE}/login`)
    await page.waitForTimeout(400)

    await page.getByRole('link', { name: 'Forgot password?' }).click()
    await expect(page).toHaveURL(`${BASE}/forgot-password`)
  })

  test('07 — login page: "create one" link works', async ({ page }) => {
    await page.goto(`${BASE}/login`)
    await page.waitForTimeout(400)

    await page.getByRole('link', { name: 'Create one' }).click()
    await expect(page).toHaveURL(`${BASE}/register`)
  })

  // --- Register page ---

  test('08 — register page renders with correct elements', async ({ page }) => {
    await page.goto(`${BASE}/register`)
    await page.waitForTimeout(400)

    await expect(page.getByRole('heading', { name: 'Create account' })).toBeVisible()
    await expect(page.getByText('Join AP Store to start shopping')).toBeVisible()

    await expect(page.getByLabel('First name')).toBeVisible()
    await expect(page.getByLabel('Last name')).toBeVisible()
    await expect(page.getByLabel('Email address')).toBeVisible()
    await expect(page.getByLabel('Phone number')).toBeVisible()
    await expect(page.getByLabel('Password', { exact: true })).toBeVisible()
    await expect(page.getByLabel('Confirm password', { exact: true })).toBeVisible()
    await expect(page.getByLabel(/I agree to the Terms/)).toBeVisible()

    await expect(page.getByRole('button', { name: /Create account/ })).toBeVisible()
  })

  test('09 — register page shows validation errors on empty submit', async ({ page }) => {
    await page.goto(`${BASE}/register`)
    await page.waitForTimeout(400)

    await page.getByRole('button', { name: /Create account/ }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('Must be at least 2 characters').first()).toBeVisible()
    await expect(page.getByText('Enter a valid email address')).toBeVisible()
    await expect(page.getByText('Password must be at least 8 characters')).toBeVisible()
    await expect(page.getByText('Please confirm your password')).toBeVisible()
    await expect(page.getByText('You must accept the Terms of Service')).toBeVisible()
  })

  test('10 — register page: password strength meter updates', async ({ page }) => {
    await page.goto(`${BASE}/register`)
    await page.waitForTimeout(400)

    // Empty password: no strength meter
    await expect(page.getByText('Password strength')).not.toBeVisible()

    // Weak password
    await page.getByLabel('Password', { exact: true }).fill('abc')
    await page.waitForTimeout(200)
    await expect(page.getByText('Password strength')).toBeVisible()

    // Strong password
    await page.getByLabel('Password', { exact: true }).fill('MyP@ssw0rd!Long')
    await page.waitForTimeout(200)
    await expect(page.getByText(/Strong|Very strong/)).toBeVisible()
  })

  test('11 — register page: password validation messages', async ({ page }) => {
    await page.goto(`${BASE}/register`)
    await page.waitForTimeout(400)

    await page.getByLabel('Password', { exact: true }).fill('short')
    await page.getByLabel('Password', { exact: true }).blur()
    await page.waitForTimeout(200)

    await expect(page.getByText('Password must be at least 8 characters')).toBeVisible()
  })

  test('12 — register page: passwords must match', async ({ page }) => {
    await page.goto(`${BASE}/register`)
    await page.waitForTimeout(400)

    await page.getByLabel('Password', { exact: true }).fill('ValidPass1!')
    await page.getByLabel('Confirm password', { exact: true }).fill('DifferentPass1!')
    await page.getByLabel('Confirm password', { exact: true }).blur()
    await page.waitForTimeout(200)

    await expect(page.getByText('Passwords do not match')).toBeVisible()
  })

  test('13 — register page: "sign in" link works', async ({ page }) => {
    await page.goto(`${BASE}/register`)
    await page.waitForTimeout(400)

    await page.getByRole('link', { name: 'Sign in' }).click()
    await expect(page).toHaveURL(`${BASE}/login`)
  })

  test('14 — register page: successful registration navigates to home', async ({ page }) => {
    await page.goto(`${BASE}/register`)
    await page.waitForTimeout(400)

    await page.getByLabel('First name').fill('Jane')
    await page.getByLabel('Last name').fill('Smith')
    await page.getByLabel('Email address').fill('jane@example.com')
    await page.getByLabel('Phone number').fill('+1 555 123 4567')
    await page.getByLabel('Password', { exact: true }).fill('MyP@ssw0rd!Long')
    await page.getByLabel('Confirm password', { exact: true }).fill('MyP@ssw0rd!Long')
    await page.getByLabel(/I agree to the Terms/).check()
    await page.waitForTimeout(200)

    await page.getByRole('button', { name: /Create account/ }).click()
    await page.waitForTimeout(1200)

    await expect(page).toHaveURL(`${BASE}/`)
  })

  // --- Forgot Password page ---

  test('15 — forgot password page renders correctly', async ({ page }) => {
    await page.goto(`${BASE}/forgot-password`)
    await page.waitForTimeout(400)

    await expect(page.getByRole('heading', { name: 'Forgot your password?' })).toBeVisible()
    await expect(page.getByText('Enter your email and we')).toBeVisible()
    await expect(page.getByLabel('Email address')).toBeVisible()
    await expect(page.getByRole('button', { name: /Send reset link/ })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Back to sign in' })).toBeVisible()
  })

  test('16 — forgot password page shows validation error', async ({ page }) => {
    await page.goto(`${BASE}/forgot-password`)
    await page.waitForTimeout(400)

    await page.getByRole('button', { name: /Send reset link/ }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('Enter a valid email address')).toBeVisible()
  })

  test('17 — forgot password: successful submit shows success state', async ({ page }) => {
    await page.goto(`${BASE}/forgot-password`)
    await page.waitForTimeout(400)

    await page.getByLabel('Email address').fill('user@example.com')
    await page.getByRole('button', { name: /Send reset link/ }).click()
    await page.waitForTimeout(1200)

    await expect(page.getByText('Check your inbox')).toBeVisible()
    await expect(page.getByText('user@example.com')).toBeVisible()
    await expect(page.getByText('Back to sign in')).toBeVisible()
  })

  test('18 — forgot password: "try again" on success state resets form', async ({ page }) => {
    await page.goto(`${BASE}/forgot-password`)
    await page.waitForTimeout(400)

    await page.getByLabel('Email address').fill('user@example.com')
    await page.getByRole('button', { name: /Send reset link/ }).click()
    await page.waitForTimeout(1200)

    await expect(page.getByText('Check your inbox')).toBeVisible()

    await page.getByRole('button', { name: 'Try again' }).click()
    await page.waitForTimeout(200)

    // Should show form again
    await expect(page.getByLabel('Email address')).toBeVisible()
    await expect(page.getByText('Forgot your password?')).toBeVisible()
  })

  test('19 — forgot password: "back to sign in" links to login', async ({ page }) => {
    await page.goto(`${BASE}/forgot-password`)
    await page.waitForTimeout(400)

    await page.getByLabel('Email address').fill('user@example.com')
    await page.getByRole('button', { name: /Send reset link/ }).click()
    await page.waitForTimeout(1200)

    await page.getByRole('link', { name: 'Back to sign in' }).click()
    await expect(page).toHaveURL(`${BASE}/login`)
  })

  test('20 — forgot password: "back to sign in" in footer works', async ({ page }) => {
    await page.goto(`${BASE}/forgot-password`)
    await page.waitForTimeout(400)

    await page.getByRole('link', { name: 'Back to sign in' }).click()
    await expect(page).toHaveURL(`${BASE}/login`)
  })

  // --- Responsive ---

  test('21 — login page renders on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto(`${BASE}/login`)
    await page.waitForTimeout(400)

    await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible()
    await expect(page.getByLabel('Email address')).toBeVisible()
    await expect(page.getByRole('button', { name: /Sign in/ })).toBeVisible()
  })

  test('22 — register page renders on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto(`${BASE}/register`)
    await page.waitForTimeout(400)

    await expect(page.getByRole('heading', { name: 'Create account' })).toBeVisible()
    await expect(page.getByLabel('First name')).toBeVisible()
    await expect(page.getByLabel('Last name')).toBeVisible()
  })

  // --- Auth layout ---

  test('23 — auth layout shows brand and back link', async ({ page }) => {
    await page.goto(`${BASE}/login`)
    await page.waitForTimeout(400)

    // Brand
    await expect(page.getByLabel('AP Store')).toBeVisible()
    // Back link
    await expect(page.getByRole('link', { name: /Back to store/ })).toBeVisible()
  })

  test('24 — auth layout: back to store link navigates home', async ({ page }) => {
    await page.goto(`${BASE}/login`)
    await page.waitForTimeout(400)

    await page.getByRole('link', { name: /Back to store/ }).click()
    await expect(page).toHaveURL(`${BASE}/`)
  })

  // --- Social login buttons ---

  test('25 — login page shows social login buttons', async ({ page }) => {
    await page.goto(`${BASE}/login`)
    await page.waitForTimeout(400)

    const googleBtn = page.getByRole('button', { name: 'Google' })
    await expect(googleBtn).toBeVisible()
    const appleBtn = page.getByRole('button', { name: 'Apple' })
    await expect(appleBtn).toBeVisible()
  })

  // --- Auth persistence ---

  test('26 — authenticated state persists after page reload', async ({ page }) => {
    // Login first
    await page.goto(`${BASE}/login`)
    await page.waitForTimeout(400)
    await page.getByLabel('Email address').fill('test@example.com')
    await page.getByLabel('Password', { exact: true }).fill('password123')
    await page.getByRole('button', { name: /Sign in/ }).click()
    await page.waitForTimeout(1200)
    await expect(page).toHaveURL(`${BASE}/`)

    // Reload and check auth state persists
    await page.reload()
    await page.waitForTimeout(500)

    // Auth state is in localStorage (persisted by zustand)
    const authData = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('ap-store-auth') || '{}')
    })
    expect(authData.state?.isAuthenticated).toBe(true)
  })
})