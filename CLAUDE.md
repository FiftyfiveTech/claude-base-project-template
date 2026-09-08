# LeaveDesk

This file is the primary AI/developer entry point for this repo. It gives orientation and rules;
detailed, sourced content lives in `docs/` and is referenced, not repeated, below.

## Project overview

LeaveDesk is a leave-request system: employees submit requests, a manager approves or rejects
them. It is one shared bootcamp capstone project — fixed features and acceptance criteria, own
stack and design decisions. Full problem statement, users, and scope: `docs/prd.md`. Testable
acceptance criteria, request lifecycle, and leave-type quotas: `docs/srs.md`.

## Tech stack

npm-workspaces monorepo:

- `apps/api` — Express + TypeScript, ESM (NodeNext), `pg` (no ORM), Postgres.
- `apps/web` — React + Vite + Tailwind v4, TypeScript.
- `db` — Postgres 16, via Docker.

No test runner is configured in either app yet (see `docs/questions.md`, Backend/Frontend).

## Folder structure

```
apps/
  api/
    src/
      config.ts        # the only place process.env is read; fails loudly on a missing var
      errors.ts         # AppError + subclasses, carry a `code` and HTTP `status`
      middleware/       # errorHandler.ts, actingUser.ts (cosmetic identity), requireManager.ts
      routes/           # HTTP only — parse, call one service function, respond
      services/         # business logic, no HTTP/Express types
      db/               # pool.ts (pg Pool), migrate.ts, rollback.ts
      test/             # testDb.ts (test-database setup), integration tests
    migrations/         # NNNN_name.up.sql + NNNN_name.down.sql, applied in filename order
    Dockerfile          # multi-stage: build compiles TS, runtime has no dev deps
  web/
    src/
      api/client.ts     # the only module that calls fetch; always hits a relative /api path
      components/       # LoginPage, AppShell, DashboardPage, ApprovalsPage, ProfilePage, ...
      App.tsx
    vite.config.ts      # dev-server proxy: /api -> API_PROXY_TARGET (see below)
    Dockerfile          # single-stage, dev-mode (runs `vite`, not a production build)
docker-compose.yml       # db + api + web
docs/                    # knowledge base — see Documentation index below
```

## Architecture summary

Layering is one-directional: `routes → services → db` in `apps/api`; the web app calls the API
only through `apps/web/src/api/client.ts` over a relative `/api/...` path, proxied by Vite to
`API_PROXY_TARGET`. There is no authentication — an "acting as" switcher stands in for login.
Full detail, request path diagram, and current implementation state: `docs/architecture.md`.

## Documentation index

| File | Contents |
|---|---|
| `docs/prd.md` | Problem, users, Must/Should/Could scope, why Could was cut. |
| `docs/srs.md` | Acceptance criteria as testable statements, request lifecycle, leave-type quotas, day-count rule. |
| `docs/architecture.md` | System shape, request path, layering, config, current implementation state. |
| `docs/api-contracts.md` | Base path, error envelope, endpoints that exist, endpoints not yet designed. |
| `docs/database-schema.md` | Migration conventions, tables that exist, schema not yet designed. |
| `docs/features.md` | Every PRD/SRS feature mapped to its current build status. |
| `docs/coding-standards.md` | Project-specific code style, naming, error handling, logging. |
| `docs/design.md` | UI component inventory, feature→component mapping, what's not yet designed. |
| `docs/questions.md` | Every open ambiguity/missing requirement, grouped by area. Check here before assuming a rule that isn't written down. |

## Coding conventions

Summary: layering is one-directional, errors are `AppError` subclasses handled by a single
`errorHandler`, config is centralized in `config.ts`, ESM imports use explicit `.js` extensions,
the web app's only `fetch` call site is `apps/web/src/api/client.ts`. Full, sourced detail:
`docs/coding-standards.md`.

## Database conventions

Summary: plain SQL migration pairs (`NNNN_name.up.sql` / `.down.sql`) tracked in
`schema_migrations`, applied transactionally, never edited once applied anywhere. Full schema
(what exists today, what's undecided): `docs/database-schema.md`.

## API conventions

Summary: relative `/api/...` paths only from the frontend; every error response is
`{ error: { code, message } }` via the shared `errorHandler`. Full contract and the one endpoint
that currently exists: `docs/api-contracts.md`.

## Development workflow

**Full containerized stack — the only command a new joiner needs:**
```
docker compose up
```
Builds and starts `db`, `api`, `web`. `api` waits for `db`'s healthcheck, then runs pending
migrations automatically (`apps/api/docker-entrypoint.sh`) before starting the server. Web on
http://localhost:5173, API on http://localhost:4000.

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
- `npm run test` — Vitest for both apps (needs `TEST_DATABASE_URL` reachable for `apps/api`'s
  integration test, see `docs/database-schema.md`). `npm run test:e2e` — the one Playwright spec,
  against a running dev server (`E2E_BASE_URL`, defaults to `:5173`). See
  `docs/coding-standards.md`.

For any feature-sized task, follow the "Constraints and workflow" section below in full.

## Important project rules

- Layering is one-directional: routes → services → db. A route never talks to `pool` directly;
  a service never imports `express`.
- Every error thrown in a service is an `AppError` subclass with a `code` and `status`; the
  single `errorHandler` middleware maps it to `{ error: { code, message } }`. Don't
  `res.status().json()` an error from inside a route handler.
- Config only comes from `config.ts`. No other file reads `process.env` in `apps/api`.
- Migrations are applied in filename order by `apps/api/src/db/migrate.ts`. Add the next one as
  `0005_*`; never edit a file that's already been applied anywhere.
- The frontend never hardcodes an API host or port — always a relative `/api/...` path.
- No real auth, and none is planned (`docs/prd.md` explicitly cuts it). What exists is a decided,
  cosmetic identity: `POST /auth/login` matches an email to a seeded user (password unchecked),
  and the client resends that user's id as the `x-acting-user` header on every later request
  (`apps/api/src/middleware/actingUser.ts`). This is the mechanism, not a placeholder for a future
  one — see `docs/architecture.md` (Authentication) and `docs/api-contracts.md` before changing
  it.
- Documentation standard: every feature ships with its docs updated in the same commit — never
  "later". Docs live in `/docs` as the fixed set listed above; add a new file only when a subject
  genuinely has no home. ADRs (if any are needed) go in `/docs/decisions`, numbered, one decision
  per file, never edited after acceptance — superseded by a new ADR instead. API changes update
  `docs/api-contracts.md` in the same PR as the code. Fix stale docs the moment you find them,
  even when unrelated to your task.
- Never invent a rule the PRD/SRS/design docs don't state. If something is implied but not
  written down, it's a question — add it to `docs/questions.md` instead of guessing.

## Instructions for AI agents

- Read `docs/questions.md` before assuming any rule not explicitly stated in `docs/prd.md` or
  `docs/srs.md`. If you need an answer to build a feature and it isn't there, ask — don't guess
  and don't silently pick a default.
- When you add or change a feature, update `docs/features.md`'s status for that feature and any
  other doc whose content the change affects, in the same change.
- When a PRD/SRS ambiguity gets resolved by a real decision (in conversation or in a spec), move
  it out of `docs/questions.md` and into the doc it belongs in.

### Advisor checkpoints (non-negotiable)

> Implementation note: this environment has no tool literally named `advisor`. Wherever these
> rules say `advisor()`, spawn a `Plan`-type subagent for an independent second opinion and show
> its response before acting on it — that's the standing substitution until a real advisor tool
> exists.

Call advisor() BEFORE acting, not after, at each of these:
- Architectural changes — new service, new layer, new cross-cutting dependency, or anything that
  changes how modules talk to each other.
- Database schema changes — every migration, before it is written; and again after it is
  written, before it is applied. Ask explicitly about: table lock risk, rollback / down
  migration, data left in an invalid state, index coverage, N+1 risk.
- API contract changes — new endpoint, changed response shape, changed error format. Ask: does
  this break an existing consumer, is the error shape consistent, is pagination needed.
- Design decisions with more than one defensible answer — state the options and your
  recommendation to the advisor, don't ask an open question.
- When you believe a task is complete, before declaring it done.
- When stuck after two failed attempts, or when changing approach.

Give the advisor what you tried and why. If its advice conflicts with primary-source evidence you
already have (the file says X, the test proves Y), do not silently switch — surface the conflict
in one more advisor call. Do NOT call advisor for routine edits, formatting, or one-line fixes.

# Constraints and workflow

## Constraints

- For feature implementation, always follow test-driven development.

## Workflow for every feature

1. Gather the description from the ticket.
2. Brainstorm the feature with me — surface the decisions and anything I missed.
3. Finalise an implementation plan (spec) and get my agreement before coding.
4. Implement test-first: a failing test, then the code that passes it.
5. Fill in remaining coverage — unit tests, then end-to-end.
6. Run the unit and e2e suites. Show me the actual output.
7. Tell me exactly what to verify manually, step by step.
8. Update the docs to match what we decided in this session.
9. Commit to the ongoing ticket branch.
10. Attach the session context to the ticket.

Do not skip a step because the change looks small. If a step genuinely does not apply, say so and
say why — do not silently drop it.
