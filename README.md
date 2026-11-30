# Inventory

SPA for managing incoming orders and products (Orders & Products). dZENcode test task.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router, SSR) + React
- TypeScript (strict)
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
├─ messages/   # UI translations
└─ styles/     # SCSS: variables, mixins, global styles
```
