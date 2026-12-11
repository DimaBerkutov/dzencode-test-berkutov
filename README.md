# Inventory

SPA for managing incoming orders and products (Orders & Products). dZENcode test task.

## Live demo

https://inventory-orders-demo.onrender.com

Log in with the [demo account](#demo-account). The app is hosted on the free plan of Render: after 15 minutes without visits it goes to sleep, so the first page load can take about a minute. Data is kept in memory, so changes are reset when the server restarts.

## Features

- Orders: list with order details, add an order, add and delete products, delete an order
- Products: table with filters by type and specification
- Groups and Users: products grouped by department and by responsible person
- Statistics: chart of products by type and status, map of warehouses
- Search by title in the header, live clock, profile photo (stored in localStorage)
- Login with JWT in an httpOnly cookie, protected pages and API
- English and Russian UI (language switch in the header and on the Settings page)
- Real-time counter of active sessions (open tabs) via Socket.io

## Tech stack

- [Next.js](https://nextjs.org/) (App Router, SSR) + React
- TypeScript (strict)
- Redux Toolkit + RTK Query
- next-intl, jose (JWT), Recharts, React Leaflet
- Socket.io (separate Node.js server in `server/`)
- React Compiler (automatic memoization)
- SCSS with BEM naming
- Jest + React Testing Library
- ESLint, Stylelint, Prettier, Husky + lint-staged

## Getting started

The app can be started with Node.js or with Docker. Both ways need a `JWT_SECRET`.

### JWT secret

`JWT_SECRET` is the key that signs session tokens. It can be any long random string: each developer creates their own, it is never committed. Generate one with one of these commands:

With OpenSSL:

```bash
openssl rand -hex 32
```

Or with Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Demo account

- Email: `manager@inventory.test`
- Password: `Inventory2026`

### Option 1: Node.js

Requirements: Node.js 22.9+, npm 10+.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create the env file:

   ```bash
   cp .env.example .env.local
   ```

3. Paste the secret after `JWT_SECRET=` in `.env.local`.

4. Start the development server and the Socket.io server:

   ```bash
   npm run dev
   ```

5. Open http://localhost:3000 and log in with the demo account.

Production build:

```bash
npm run build
npm run start
```

### Option 2: Docker

Requirements: Docker with Docker Compose.

1. Create the env file:

   ```bash
   cp .env.example .env
   ```

2. Paste the secret after `JWT_SECRET=` in `.env`.

3. Build and start the app and the Socket.io server:

   ```bash
   docker compose up --build -d
   ```

4. Open http://localhost:3000 and log in with the demo account.

5. Stop the containers:

   ```bash
   docker compose down
   ```

## Environment variables

| Variable                 | Default                 | Description                                              |
| ------------------------ | ----------------------- | -------------------------------------------------------- |
| `JWT_SECRET`             | —                       | secret key for signing session tokens                    |
| `NEXT_PUBLIC_SOCKET_URL` | `http://localhost:4000` | Socket.io server URL for the browser (set at build time) |
| `SOCKET_PORT`            | `4000`                  | port of the Socket.io server                             |
| `CLIENT_URL`             | `http://localhost:3000` | app URL allowed by the Socket.io server (CORS)           |

## npm scripts

| Script                 | Description                                               |
| ---------------------- | --------------------------------------------------------- |
| `npm run dev`          | start the development server and the Socket.io server     |
| `npm run build`        | create a production build                                 |
| `npm run start`        | run the production build and the Socket.io server         |
| `npm run socket`       | run only the Socket.io server                             |
| `npm run socket:dev`   | run only the Socket.io server with restart on changes     |
| `npm run lint`         | lint the code with ESLint                                 |
| `npm run lint:fix`     | run ESLint with auto-fix                                  |
| `npm run lint:styles`  | lint SCSS with Stylelint                                  |
| `npm run format`       | format the code with Prettier                             |
| `npm run format:check` | check formatting without changing files                   |
| `npm run typecheck`    | run the TypeScript type check                             |
| `npm run test`         | run unit tests                                            |
| `npm run test:watch`   | run unit tests in watch mode                              |
| `npm run analyze`      | analyze the production bundle in the browser (port 4100)  |
| `npm run check`        | run all checks: types, ESLint, Stylelint, Prettier, tests |

## Tests

Unit tests use Jest and React Testing Library. Test files are placed next to the code they test (`*.test.ts`, `*.test.tsx`).

```bash
npm run test
```

## Project structure

```
db/               # MySQL database schema and seed data
server/           # Socket.io server for the active sessions counter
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
├─ test/          # helpers for unit tests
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

## Database schema

The app keeps data in memory, but the data model is also described as a MySQL schema in `db/`:

- `db/schema.sql`: tables, keys and relations
- `db/seed.sql`: the same demo data as in `src/data`
- `db/schema.mwb`: MySQL Workbench model with the diagram below

![Database schema](db/schema.png)

| Table            | Description                                               |
| ---------------- | --------------------------------------------------------- |
| `users`          | accounts for logging in                                   |
| `warehouses`     | warehouses with map coordinates                           |
| `orders`         | orders, each delivered to a warehouse                     |
| `products`       | products of an order, deleted together with the order     |
| `product_prices` | product prices in USD and UAH, one of them is the default |
| `product_groups` | groups of products (Groups page)                          |
| `employees`      | people responsible for products (Users page)              |

To open the diagram in MySQL Workbench 8.0: File → Open Model → `db/schema.mwb`.

To create the database with demo data in MySQL 8:

```bash
mysql -u root -p < db/schema.sql
mysql -u root -p < db/seed.sql
```
