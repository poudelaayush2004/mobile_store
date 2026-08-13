# AP Store

A React + Vite storefront application with customer shopping, wishlist, cart, checkout, and admin management flows.

## Features

- Product browsing and search
- Product details and category listing
- Cart and wishlist management
- User authentication and account pages
- Checkout flow with order confirmation
- Admin dashboard and management screens for products, customers, orders, employees, sales, reports, and settings

## Tech Stack

- React 19
- Vite
- React Router
- Zustand
- Framer Motion
- Tailwind CSS
- Playwright for end-to-end testing

## Project Structure

- `src/` — application source code
- `public/` — static assets
- `scripts/` — automation, verification, and screenshot scripts
- `tests/` — e2e test files
- `index.html` — app entry HTML
- `vite.config.js` — Vite config
- `playwright.config.js` — Playwright config

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the app in development mode:

   ```bash
   npm run dev
   ```

3. Open the local Vite URL shown in the terminal.

## Production Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Linting

```bash
npm run lint
```

## End-to-End Tests

```bash
npm run test:e2e
```

For the UI version:

```bash
npm run test:e2e:ui
```

## Notes

- The app uses client-side routing with protected customer and admin routes.
- Admin access checks are handled in the route setup and utility logic.
- The scripts folder contains testing and screenshot automation, and is not the app runtime itself.
