# SwiftCart

SwiftCart is a complete frontend-only eCommerce application built with Create React App, React Router, Tailwind CSS, and Context API + `useReducer`.

All products, users, cart state, and orders are managed locally in React state. The app intentionally does not persist anything, so refreshing the page resets the session. The code is structured to make a future Supabase integration easy by isolating data access in `src/services`.

## Features

- Customer signup and login simulation
- Hardcoded admin login
- Product listing and product detail routes
- Add to cart, update quantity, remove from cart
- Checkout simulation with order creation
- User dashboard with order history
- Admin dashboard with product add/edit/delete
- Admin order overview
- Responsive light-theme UI with Tailwind CSS
- Vercel-compatible SPA routing via `vercel.json`

## Demo Accounts

- Customer: `shopper@swiftcart.com` / `Shop123!`
- Admin: `admin@swiftcart.com` / `Admin123!`

## Project Structure

```text
src/
  components/
  context/
  data/
  pages/
  services/
  utils/
```

## Local Setup

```bash
npm install
npm start
```

Open `http://localhost:3000` after the dev server starts.

## Other Scripts

```bash
npm test
npm run build
```

## Architecture Notes

- `src/data` stores the local mock data.
- `src/services` exposes mock service functions such as product loading, auth, and order creation.
- `src/context/StoreContext.js` owns app state and orchestrates service calls.
- UI components and pages consume the store without needing to know whether data comes from mock files or a future backend.

## Deployment

The app is ready for static deployment on Vercel.

- Build command: `npm run build`
- Output directory: `build`
- SPA rewrite support is configured in `vercel.json`
