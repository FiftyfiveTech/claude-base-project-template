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
- `db/` — `pool.ts` (the shared `pg.Pool`), `migrate.ts`, `rollback.ts`.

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

As of this writing, the only functionality that exists is a health check
(`GET /health` → `services/health.service.ts` → `SELECT 1` against Postgres) and one seeded
reference table, `leave_types` (see `docs/database-schema.md`). No leave-request domain code —
no users/employees/manager table, no leave-request table, no balance ledger — has been built yet.
The frontend's "acting as" switcher (`ActingAsSwitcher.tsx`) is a UI-only stub: it holds local
state and sends nothing over the network. See `docs/features.md` for status per PRD/SRS feature
and `docs/questions.md` for what the domain design still needs to decide.

## Authentication

There is no authentication. The "acting as" switcher is a stand-in for a login flow, per
`docs/prd.md` (Users) and `docs/srs.md` (AC-1). It must not be wired to a real request header
until real auth is designed — this is an explicit rule in the existing project instructions, not
an inference.
