# LeaveDesk

npm-workspaces monorepo: `packages/backend` (Express + Postgres), `packages/frontend`
(React + Vite + Tailwind). Root `package.json` has no dependencies of its own — it only
holds workspace-wide scripts.

## Commands

- `npm run dev:backend` — API on :4000, restarts on file change (`node --watch`).
- `npm run dev:frontend` — Vite dev server on :5173.
- `npm run db:up` / `npm run db:down` — Postgres via `docker-compose.yml`.
- `npm run db:migrate` — applies `packages/backend/src/db/migrations/*.sql` in order,
  tracked in a `schema_migrations` table. Add a new migration as the next-numbered
  `.sql` file; never edit an already-applied one.
- `npm run db:seed` — idempotent (`ON CONFLICT DO UPDATE`/`DO NOTHING`), safe to rerun.

## Auth is mocked

No real login. Every API request must carry an `x-acting-user` header set to an
employee's email. `packages/backend/src/middleware/auth.js` resolves it to an employee
row and sets `req.user`. The frontend's `useActingUser` hook stores the chosen email in
`localStorage` and `api/client.js` attaches it to every request. When real auth lands,
that middleware is the only place session/token verification needs to plug in — routes
and services already just read `req.user`.

## Backend layering

`routes/` → `services/` → `repositories/`, strictly one-directional. Routes parse the
request and call one service function — no business logic there. Services hold the
rules (balance checks, authorization by role/manager relationship) and know nothing
about HTTP. Repositories are the only files that import `pool` from `db/pool.js`.

Multi-step writes (creating a leave request + decrementing a balance; deciding a
request + restoring a balance on rejection) run inside one transaction using
`pool.connect()` + `BEGIN`/`COMMIT`/`ROLLBACK` — see `leaveRequests.service.js`. Follow
that pattern for any new write that touches more than one table.

Errors are typed (`src/errors.js`): throw `ValidationError`/`ForbiddenError`/
`NotFoundError`/`UnauthorizedError` from services, and the single `errorHandler`
middleware in `app.js` maps them to the right HTTP status. Don't `res.status().json()`
errors from inside a route handler directly.

## Domain model

- `employees` — has `role` (`employee`|`manager`) and optional `manager_id`.
- `leave_types` — Annual/Sick/Unpaid, each with a `default_days_per_year`.
- `leave_balances` — per employee, per leave type, per year. `total_days` /
  `used_days`. Seeded once per year from `leave_types.default_days_per_year`.
- `leave_requests` — `days_requested` counts weekdays only (see
  `countBusinessDays` in `leaveRequests.service.js`); `status` starts `pending`.
  Approving is a no-op on the balance (already decremented at creation); rejecting
  restores the days.
- A manager can only list/decide on requests from their own direct reports
  (`employees.manager_id`), enforced in the service layer, not just the UI.

## Frontend

Data fetching is plain `fetch` in `src/api/client.js` — no React Query/SWR added yet.
If this grows past a couple of dashboard-style pages, that's the point to introduce
one rather than hand-rolling more `useEffect` fetch/cache logic.

Tailwind tokens are defined in `tailwind.config.js` under `colors` (`bg`, `surface`,
`text.primary`, `text.secondary`, `border`, `accent`, `danger`, `success`, `warning`).
Use those class names, not raw hex/arbitrary values.

## Claude Code config

`.claude/skills/*` (backend-practices, frontend-practices, feature-development,
testing, code-review, ponytail-minimalism) load automatically by task match — see
`README.md` for the full table. `.claude/hooks/*` block secrets, `.env` edits, and
destructive bash; they run on every Write/Edit and Bash call, no action needed.

Do **not** run the "Codebase Memory MCP" installer the setup-reminder hook suggests
without reading the script first — see the note in `README.md`.
