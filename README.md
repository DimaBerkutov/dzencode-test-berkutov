# Inventory

SPA for managing incoming orders and products (Orders & Products). dZENcode test task.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router, SSR) + React
- TypeScript (strict)
- Redux Toolkit + RTK Query
- SCSS with BEM naming
- ESLint, Stylelint, Prettier

## Requirements

- Node.js 20.9+ (22 or newer recommended)
- npm 10+

## Getting started

```bash
npm install
npm run dev
```

The app will be available at http://localhost:3000.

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
├─ app/        # pages and layouts (App Router)
│  └─ api/     # REST API (Route Handlers)
├─ data/       # mock data (JSON)
├─ lib/        # helpers and in-memory data store
├─ messages/   # UI translations
├─ store/      # Redux store and RTK Query API
├─ styles/     # SCSS: variables, mixins, global styles
└─ types/      # TypeScript types
```

## REST API

| Method   | URL                   | Description                                 |
| -------- | --------------------- | ------------------------------------------- |
| `GET`    | `/api/orders`         | all orders with their products              |
| `GET`    | `/api/orders/:id`     | one order with its products                 |
| `DELETE` | `/api/orders/:id`     | delete an order and its products            |
| `GET`    | `/api/products`       | all products                                |
| `GET`    | `/api/products?type=` | products of one type, e.g. `?type=Monitors` |
