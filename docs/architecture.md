# Architecture

Source: repository code as of this writing (`apps/api`, `apps/web`, `docker-compose.yml`,
root `package.json`), and `docs/prd.md` / `docs/srs.md` for product scope.

## System shape

npm-workspaces monorepo with two applications and one shared datastore:

```
apps/api   Express + TypeScript (ESM/NodeNext) — HTTP API
apps/web   React + Vite + Tailwind v4 + TypeScript — browser client
db         Postgres 16 (Docker), no ORM — raw SQL via `pg`
```

`docker-compose.yml` runs all three as `db`, `api`, `web` services. `api` waits for `db`'s
healthcheck, then runs pending migrations (`apps/api/docker-entrypoint.sh`) before starting the
server. `web` runs Vite's dev server (not a production build) inside its container.

## Request path

```
browser → apps/web (Vite dev server, :5173)
            │  same-origin fetch to a relative /api/* path
            ▼
          Vite dev-server proxy (vite.config.ts)
            │  forwards to API_PROXY_TARGET
            ▼
apps/api (Express, :4000) → routes → services → db/pool.ts (pg Pool) → Postgres
```

`API_PROXY_TARGET` defaults to `http://localhost:4000` for local (non-Docker) dev and is set to
`http://api:4000` by `docker-compose.yml` so the `web` container reaches `api` by Docker service
name. The web app never hardcodes an API host or port — see `apps/web/src/api/client.ts`.

## Layering (apps/api)

One-directional: `routes → services → db`.

- `routes/` — HTTP only: parse the request, call one service function, respond or `next(err)`.
  A route never talks to `pool` directly.
- `services/` — business logic. No `express` types. Throws `AppError` subclasses on failure.
- `middleware/` — `errorHandler.ts`, plus `actingUser.ts` (resolves the cosmetic identity header
  into `req.actingUser`, see Authentication below) and `requireManager.ts` (role gate).
- `db/` — `pool.ts` (the shared `pg.Pool`), `migrate.ts` (exports `applyMigrations()`, reused by
  the test suite's own database setup), `rollback.ts`.

Errors thrown by a service are caught by the single `errorHandler` middleware
(`apps/api/src/middleware/errorHandler.ts`), which maps `AppError` subclasses to
`{ error: { code, message } }` with the error's own HTTP status, and anything else to a generic
500. See `docs/api-contracts.md` for the response envelope and `docs/coding-standards.md` for the
`AppError` pattern itself.

## Configuration

`apps/api/src/config.ts` is the only place `process.env` is read in the API; every other module
imports `config` from there. A missing required variable fails loudly at process startup
(`requireEnv`), not silently as `undefined` inside a request handler.

## Current implementation state

The full Must slice (`docs/prd.md` §4.1, all 9 acceptance criteria) is built: cosmetic login,
submit/approve/reject, the derived balance ledger, and history filterable by status — see
`docs/features.md` for the feature-by-feature status and `docs/api-contracts.md` /
`docs/database-schema.md` for the contracts. Should-gated items (cancel-pending, half-day,
overlap detection, an in-app badge) are deliberately not built yet, per `docs/prd.md` §4.2.

## Authentication

There is still no *real* authentication — that remains an explicit PRD Could-cut
(`docs/prd.md` §4). What now exists is a decided, cosmetic identity mechanism (reconciling the
imported design against AC-1 — see `docs/design.md`): `POST /auth/login` looks a user up by email
only (password is accepted but never checked), and the client resends that user's id on every
later request as an `x-acting-user` header, which `apps/api/src/middleware/actingUser.ts` resolves
back to a `users` row. This header is trivially forgeable by anything hitting the API directly —
an accepted risk, since cryptographic auth is out of scope — but it does make the legitimate web
client's role-gating and per-employee data scoping (AC-5) real, not just a UI convention: manager-
only routes check `req.actingUser.role` from the database, and `scope=mine` reads always filter by
the header-resolved id, never a client-supplied one. Full contract: `docs/api-contracts.md`.
