# LeaveDesk

A leave-management app. npm-workspaces monorepo: `apps/api` (Express + TypeScript, ESM) and `apps/web` (React + Vite + Tailwind v4, TypeScript). Currently there is only a health-check endpoint and one seeded table (`leave_types`) — no leave-request domain code yet.

## Commands

**Full containerized stack — the only command a new joiner needs:**
```
docker compose up
```
Builds and starts `db`, `api`, `web`. `api` waits for `db`'s healthcheck, then runs pending migrations automatically (`apps/api/docker-entrypoint.sh`) before starting the server. Web on http://localhost:5173, API on http://localhost:4000.

**Local dev without Docker for api/web** (Postgres still runs in Docker):
```
npm install
npm run db:up                              # Postgres in Docker, published on localhost:5433
cp apps/api/.env.example apps/api/.env
npm run db:migrate
npm run dev                                 # starts apps/api (:4000) and apps/web (:5173) together
```

Other commands:
- `npm run typecheck` / `npm run build` — both apps.
- `npm run db:rollback` — reverts the most recently applied migration.
- `npm run db:reset` — wipes the named Postgres volume and brings the whole stack back up fresh.
- Tests: **none exist yet** — no test runner is configured.

## Repo layout
```
apps/
  api/
    src/
      config.ts        # the only place process.env is read; fails loudly on a missing var
      errors.ts         # AppError + subclasses, carry a `code` and HTTP `status`
      middleware/errorHandler.ts
      routes/           # HTTP only — parse, call one service function, respond
      services/         # business logic, no HTTP/Express types
      db/               # pool.ts (pg Pool), migrate.ts, rollback.ts
    migrations/         # NNNN_name.up.sql + NNNN_name.down.sql, applied in filename order
    Dockerfile          # multi-stage: build compiles TS, runtime has no dev deps
  web/
    src/
      api/client.ts     # the only module that calls fetch; always hits a relative /api path
      components/       # ActingAsSwitcher (auth stub), ApiStatus
      App.tsx
    vite.config.ts      # dev-server proxy: /api -> API_PROXY_TARGET (see below)
    Dockerfile          # single-stage, dev-mode (runs `vite`, not a production build)
docker-compose.yml       # db + api + web
```

## Conventions we actually follow
- Layering is one-directional: routes → services → db. A route never talks to `pool` directly; a service never imports `express`.
- Every error thrown in a service is an `AppError` subclass (`errors.ts`) with a `code` and `status`; the single `errorHandler` middleware maps it to `{ error: { code, message } }`. Don't `res.status().json()` an error from inside a route handler.
- Config only comes from `config.ts`. No other file reads `process.env` in `apps/api`.
- Migrations are plain SQL file pairs (`*.up.sql` / `*.down.sql`) tracked in a `schema_migrations` table, applied in filename order by `apps/api/src/db/migrate.ts`. Add the next one as `0002_*`; never edit a file that's already been applied anywhere.
- The frontend never hardcodes an API host or port. `apps/web/src/api/client.ts` always calls a relative `/api/...` path; Vite's dev-server proxy (`vite.config.ts`) forwards it to `API_PROXY_TARGET` — defaults to `http://localhost:4000` for local dev, set to `http://api:4000` by `docker-compose.yml` so the `web` container can reach the `api` container by service name.
- No auth yet. An "acting as" user switcher exists in the web layout (`ActingAsSwitcher.tsx`) as a stub — it holds UI state but sends nothing over the network. Don't wire it to a header until real auth is designed.

## Documentation standard
- Every feature ships with its docs updated in the same commit — never "later".
- Docs live in /docs as a fixed, small set of subject files — architecture,
  api-contracts, database-schema, features, coding-standards, design,
  questions. Add a new file only when a subject genuinely has no home.
- ADRs in /docs/decisions, numbered, one decision per file, never edited
  after acceptance — superseded by a new ADR instead.
- API changes update docs/api-contracts.md in the same PR as the code.
- README answers exactly: what this is, how to run it, how to test it.
  Everything deeper is a link.
- Fix stale docs the moment you find them, even when unrelated to your task.

## Advisor checkpoints (non-negotiable)

> Implementation note: this environment has no tool literally named `advisor`. Wherever these rules say `advisor()`, spawn a `Plan`-type subagent for an independent second opinion and show its response before acting on it — that's the standing substitution until a real advisor tool exists.

Call advisor() BEFORE acting, not after, at each of these:
- Architectural changes — new service, new layer, new cross-cutting
  dependency, or anything that changes how modules talk to each other.
- Database schema changes — every migration, before it is written; and again
  after it is written, before it is applied. Ask explicitly about: table lock
  risk, rollback / down migration, data left in an invalid state, index
  coverage, N+1 risk.
- API contract changes — new endpoint, changed response shape, changed error
  format. Ask: does this break an existing consumer, is the error shape
  consistent, is pagination needed.
- Design decisions with more than one defensible answer — state the options
  and your recommendation to the advisor, don't ask an open question.
- When you believe a task is complete, before declaring it done.
- When stuck after two failed attempts, or when changing approach.

Give the advisor what you tried and why. If its advice conflicts with
primary-source evidence you already have (the file says X, the test proves
Y), do not silently switch — surface the conflict in one more advisor call.
Do NOT call advisor for routine edits, formatting, or one-line fixes.
