# Inventory

SPA for managing incoming orders and products (Orders & Products). dZENcode test task.

## Features

- Orders: list with order details, add an order, add and delete products, delete an order
- Products: table with filters by type and specification
- Groups and Users: products grouped by department and by responsible person
- Statistics: chart of products by type and status, map of warehouses
- Search by title in the header, live clock, profile photo (stored in localStorage)
- Login with JWT in an httpOnly cookie, protected pages and API
- English and Russian UI (language switch in the header and on the Settings page)

## Tech stack

- [Next.js](https://nextjs.org/) (App Router, SSR) + React
- TypeScript (strict)
- Redux Toolkit + RTK Query
- next-intl, jose (JWT), Recharts, React Leaflet
- SCSS with BEM naming
- ESLint, Stylelint, Prettier, Husky + lint-staged

## Requirements

- Node.js 20.9+ (22 or newer recommended)
- npm 10+

## Getting started

```bash
npm install
cp .env.example .env.local
```

Set `JWT_SECRET` in `.env.local` to any long random string, for example:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Start the development server:

```bash
npm run dev
```

The app will be available at http://localhost:3000.

Demo account:

- Email: `manager@inventory.test`
- Password: `Inventory2026`

Production build:

```bash
npm run build
npm run start
```

## npm scripts

| Script                 | Description                                        |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | start the development server                       |
| `npm run build`        | create a production build                          |
| `npm run start`        | run the production build                           |
| `npm run lint`         | lint the code with ESLint                          |
| `npm run lint:fix`     | run ESLint with auto-fix                           |
| `npm run lint:styles`  | lint SCSS with Stylelint                           |
| `npm run format`       | format the code with Prettier                      |
| `npm run format:check` | check formatting without changing files            |
| `npm run typecheck`    | run the TypeScript type check                      |
| `npm run check`        | run all checks: types, ESLint, Stylelint, Prettier |

## Project structure

```
src/
├─ app/           # pages and layouts (App Router)
│  ├─ (main)/     # pages with the header and sidebar
│  ├─ api/        # REST API (Route Handlers)
│  └─ login/      # login page
├─ components/    # React components
├─ data/          # mock data (JSON)
├─ hooks/         # React hooks
├─ i18n/          # locale detection and switching
├─ lib/           # helpers
│  └─ server/     # server-only code: auth, cookies, in-memory data store
├─ messages/      # UI translations (en, ru)
├─ store/         # Redux store and RTK Query API
├─ styles/        # SCSS: variables, mixins, global styles
├─ types/         # TypeScript types
└─ proxy.ts       # redirects to the login page without a session
```

Data is kept in memory and resets when the server restarts.

## REST API

All endpoints except login and logout require the session cookie.

| Method   | URL                   | Description                                 |
| -------- | --------------------- | ------------------------------------------- |
| `POST`   | `/api/auth/login`     | log in, sets the session cookie             |
| `POST`   | `/api/auth/logout`    | log out, removes the session cookie         |
| `GET`    | `/api/orders`         | all orders with their products              |
| `POST`   | `/api/orders`         | create an order                             |
| `GET`    | `/api/orders/:id`     | one order with its products                 |
| `DELETE` | `/api/orders/:id`     | delete an order and its products            |
| `GET`    | `/api/products`       | all products                                |
| `GET`    | `/api/products?type=` | products of one type, e.g. `?type=Monitors` |
| `POST`   | `/api/products`       | add a product to an order                   |
| `DELETE` | `/api/products/:id`   | delete a product                            |
| `GET`    | `/api/warehouses`     | all warehouses                              |
