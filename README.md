**Live demo:** https://fast-react-pizza-1vd7.vercel.app
**Demo login:** no account needed - the menu opens straight away. At checkout any name, phone and address places a demo order.

# Fast React Pizza

A pizza ordering web application built with React, Redux Toolkit, React Router, and Tailwind CSS. Users can browse the live menu, manage their cart, optionally auto-fill their delivery address using browser geolocation, place an order (with optional priority), and track or upgrade an existing order by ID.

**Live Demo:** [fast-react-pizza-1vd7.vercel.app](https://fast-react-pizza-1vd7.vercel.app/)

## Project Background

This project is based on Jonas Schmedtmann's React course. The core flow (menu, cart, orders) follows the course; the sections below describe what I changed and added.

## Tech Stack

- **UI:** React 19, Tailwind CSS v4
- **Routing & Data:** React Router (loaders, actions, `useFetcher`, `HydrateFallback`, `errorElement`)
- **State Management:** Redux Toolkit (`user` & `cart` slices)
- **Tooling:** Vite, ESLint, Prettier, Vercel SPA config (`vercel.json`)

## Features

- **Menu & Availability:** Fetches the live pizza menu from the restaurant API, displaying ingredients, unit prices, and sold-out states.
- **Persistent Cart:** Add, remove, and adjust item quantities with a `QuantityStepper`, persisted to `localStorage`.
- **Geolocation Address Lookup:** Reverse-geocodes the user's coordinates via BigDataCloud to pre-fill the delivery address, with graceful fallback to manual entry.
- **Order Placement & Priority:** Validates customer details and phone numbers before submitting an order, with an optional 20% priority fee.
- **Order Tracking & Upgrade:** Search any order by ID from the navbar or upgrade a non-priority order to priority inline.

## What I Added Beyond the Course

- **Hardened API Layer (`src/services/apiRestaurant.js`):** Consolidated duplicate fetch logic into a single `request()` helper with network/offline error handling and `encodeURIComponent` for order IDs.
- **Validated `localStorage` Cart Persistence (`src/features/cart/cartSlice.js`, `src/store.js`):** Validates stored cart items with `isValidCartItem()` on startup and subscribes to store updates only when the `cart` reference changes.
- **Robust Geolocation Handling (`src/features/user/userSlice.js`, `src/services/apiGeocoding.js`):** Maps permission, position-unavailable, and timeout errors to clear user messages with manual address fallback.
- **Complete Route & Error Boundaries (`src/App.jsx`, `src/ui/RouteError.jsx`, `src/pages/NotFound.jsx`):** Added `RouteError` on root and child routes, a dedicated 404 page, and `HydrateFallback`.
- **Smoother Checkout & Inline Errors (`src/features/order/CreateOrder.jsx`, `src/pages/Order.jsx`):** Awaits `navigate()` before dispatching `clearCart()` so the cart doesn't flash empty during transition, and surfaces "Make priority" failures inline.
- **Reusable UI & Formatting Utilities:** Extracted `Input`, `QuantityStepper`, `CartItem`, `SearchOrder`, `formatCurrency`, and `formatCount`.

## Screenshots

![Home](docs/screenshots/home.png)
![Menu](docs/screenshots/menu.png)
![Cart](docs/screenshots/cart.png)
![Order](docs/screenshots/order.png)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Format code with Prettier
npm run format
```

## AI-Assisted UI Work

I used v0 to assist with selected UI and page-level refinements. I reviewed and integrated the resulting changes into the project. The commit history preserves the original attribution for tool-authored commits.
