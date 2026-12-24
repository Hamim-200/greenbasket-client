# GreenBasket (client)

**Smart grocery marketplace and delivery system.** This is the website. The API is in a separate repository, `greenbasket-server`.

- **Live site:** [LIVESITE](https://greenbasket-client-iota.vercel.app/)
- **Server repository:** [SERVER-REPO](https://github.com/Hamim-200/greenbasket-server)

## Purpose

Buying groceries often means visiting several shops to compare prices and check what is in stock. GreenBasket brings
local stores together in one place. Customers order from many stores in one checkout, store managers run their products
and orders, and an admin looks after the whole platform.

## Key features

**Everyone**
- Home page with a three-slide hero, featured products, special offers, stores, categories and customer reviews
- Shop page with search, category, store, price, sale and stock filters, sorting and pagination
- Basket Buddy, an AI grocery assistant that suggests real products from the shop
- Dark and light mode, and a layout for phones, tablets and desktops

**Customers**
- Register with email and password, or sign in with Google
- Cart with live stock and prices, delivery address form, and checkout
- Pay with cash on delivery or by card through Stripe (test mode)
- Order tracking, order cancelling, an overview page and a profile
- Write, edit and delete a review of GreenBasket

**Store managers**
- Overview with product, stock, order and sales numbers, and charts
- Add, edit and delete products with image upload
- Move orders step by step from Pending to Delivered

**Admin**
- Platform overview with numbers and charts
- Approve, activate and deactivate store managers
- See and filter every card payment

## npm packages

| Package | Used for |
| --- | --- |
| `react`, `react-dom` | User interface |
| `react-router` | Pages and protected routes |
| `@tanstack/react-query` | Loading and caching server data |
| `axios` | API requests |
| `better-auth` | Login, registration and sessions |
| `@react-oauth/google` | Google sign-in button |
| `tailwindcss`, `@tailwindcss/vite`, `tw-animate-css` | Styling |
| `shadcn`, `radix-ui`, `class-variance-authority`, `clsx`, `tailwind-merge` | Accessible UI components |
| `motion` | Animations |
| `swiper` | Hero and review sliders |
| `recharts` | Dashboard charts |
| `lucide-react` | Icons |
| `sonner` | Toast messages |
| `@fontsource-variable/plus-jakarta-sans` | Font |

Built with Vite and TypeScript.

## Run it on your computer

You need Node.js 22.12 or newer, and `greenbasket-server` running.

```bash
npm install
npm run dev
```

Create a `.env` file first:

| Variable | What it is |
| --- | --- |
| `VITE_API_URL` | Address of the API, for example `http://localhost:5000` |
| `VITE_GOOGLE_CLIENT_ID` | Google OAuth client ID. Without it, the Google button is hidden. |

Everything that starts with `VITE_` is public in the browser, so never put a secret in this file.

The site opens at http://localhost:5173. Use `npm run build` to make the production build.

## Folder structure

```
src/
  components/   Reusable parts, grouped by feature
  context/      Login and theme state
  hooks/        Data loading hooks
  layouts/      Public layout and dashboard layout
  lib/          API calls and helpers
  pages/        One file per page
  routes/       Router and route guards
  types/        TypeScript types
```

## Deployment

The site runs on Vercel. `vercel.json` sends every path to `index.html`, so reloading any page works.
