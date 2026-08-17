# Coding standards

Source: actual patterns in `apps/api/src` and `apps/web/src`. Only conventions specific to this
project are listed — language/framework defaults (e.g. TypeScript strict mode being "on" isn't
explained here beyond noting it's on) are left out.

## Both apps

- TypeScript `strict: true` in both `apps/api/tsconfig.json` and `apps/web/tsconfig.json`.
- ESM throughout (`"type": "module"` in both `package.json`s). Relative imports use an explicit
  `.js` extension even though the source file is `.ts` (NodeNext/Bundler module resolution) —
  e.g. `import { config } from "./config.js"`.
- No lint or formatter config exists in the repo (no `.eslintrc*`, no `.prettierrc*`,
  no `eslint.config.*`) — see `docs/questions.md`.
- No test runner is configured in either app.

## apps/api

- **Layering is one-directional**: `routes → services → db`. A route never imports `pool`
  directly; a service never imports `express` types. See `docs/architecture.md`.
- **File naming**: `<domain>.routes.ts` and `<domain>.service.ts` (e.g. `health.routes.ts`,
  `health.service.ts`) — one router/service pair per domain.
- **Errors**: every error a service throws is an `AppError` subclass (`apps/api/src/errors.ts`)
  carrying a `code` (string, e.g. `NOT_FOUND`) and `status` (HTTP code). Add new failure cases as
  new `AppError` subclasses, not by throwing a bare `Error` or constructing a response inline.
  Route handlers catch and call `next(err)`; they never call `res.status().json()` for an error.
  See `docs/api-contracts.md` for the resulting response shape.
- **Config**: `apps/api/src/config.ts` is the only file that reads `process.env`. Every other
  module imports `config` from there. A required variable that's missing must fail loudly at
  startup (`requireEnv` pattern), not surface as `undefined` later.
- **Logging**: unhandled (non-`AppError`) errors are logged server-side via `console.error` with
  a structured object (`{ msg, path, error }`) before responding with the generic 500 envelope —
  see `apps/api/src/middleware/errorHandler.ts`. No logging library is configured; `console.*` is
  the current mechanism.
- **Migrations**: see `docs/database-schema.md` for the full convention (naming, transactions,
  the "never edit an applied migration" rule).

## apps/web

- **Fetch boundary**: `apps/web/src/api/client.ts` is the only module allowed to call `fetch`.
  It always targets a relative `/api/...` path — never a hardcoded host or port. New API calls
  are added as functions on the exported `api` object in that file, not as ad-hoc `fetch` calls
  in components.
- **Async component state**: components that load data model state as a discriminated union
  (e.g. `{ status: "loading" } | { status: "success"; ... } | { status: "error"; message }`)
  rather than separate boolean/data/error fields — see `ApiStatus.tsx`.
- **Styling**: Tailwind v4 utility classes written directly in JSX `className`; no CSS modules,
  styled-components, or a separate stylesheet beyond `index.css`'s single `@import "tailwindcss"`.
- **No hardcoded environment values in browser code**: the one exception, `vite.config.ts`, runs
  in Node context at dev-server start (not shipped to the browser) and is where
  `API_PROXY_TARGET` is read.
