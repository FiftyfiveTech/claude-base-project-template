# Database schema

Source: `apps/api/migrations/` (actual applied schema) and `apps/api/src/db/` (migration
tooling behavior). Postgres 16, no ORM — raw SQL via `pg`.

## Migration conventions

- Plain SQL file pairs: `NNNN_name.up.sql` / `NNNN_name.down.sql`, applied in filename order.
- Applied migrations are tracked in a `schema_migrations` table (`name TEXT PRIMARY KEY`,
  `applied_at TIMESTAMPTZ NOT NULL DEFAULT now()`), created automatically by
  `apps/api/src/db/migrate.ts` if it doesn't exist.
- Each migration runs inside a single transaction (`BEGIN`/`COMMIT`, `ROLLBACK` on error) —
  `apps/api/src/db/migrate.ts`'s exported `applyMigrations()`, also reused by the API's own test
  setup (`apps/api/src/test/testDb.ts`) to bring up a separate test database.
- `npm run db:rollback` reverts only the single most-recently-applied migration (by
  `applied_at DESC LIMIT 1`), running its paired `.down.sql`.
- The next migration is numbered `0005_*`. A migration file that has already been applied
  anywhere must never be edited — this is an explicit project rule, not inferred.
- Migrations run automatically on container start via `apps/api/docker-entrypoint.sh`
  (`node dist/db/migrate.js` before `node dist/server.js`).
- `pg`'s default `DATE` (OID 1082) type parser promotes a `DATE` column to a JS `Date` at
  local-timezone midnight, which then serializes shifted by the server's UTC offset. Since
  `start_date`/`end_date` are plain calendar dates with no time-of-day meaning (SRS §4's inclusive
  day-count rule), `apps/api/src/db/pool.ts` overrides that parser to return the raw
  `"YYYY-MM-DD"` string instead — found and fixed while manually verifying the UI (see
  `docs/features.md`).

## Tables that exist today

### `leave_types` (`0001_leave_types.up.sql`, altered by `0004_unpaid_leave_type.up.sql`)

| Column | Type | Constraints |
|---|---|---|
| `id` | `SERIAL` | `PRIMARY KEY` |
| `name` | `TEXT` | `NOT NULL`, `UNIQUE` |
| `default_days_per_year` | `INTEGER` | `CHECK (default_days_per_year IS NULL OR default_days_per_year >= 0)` — nullable since `0004` |

Seeded rows (Casual/Sick/Earned match the quotas fixed in `docs/srs.md` §3; Unpaid was added
reconciling the imported design against that fixed table — see `docs/design.md`):

| name | default_days_per_year |
|---|---|
| Casual | 10 |
| Sick | 6 |
| Earned | 12 |
| Unpaid | `NULL` (no quota — unlimited, tracked but never refused for exceeding a balance) |

`0004`'s down migration deletes the Unpaid row before restoring `NOT NULL` and the original
`>= 0` check; it is not safe to run once a real `leave_requests` row references Unpaid (the FK
blocks the delete) — an accepted, stated limitation of a dev-only rollback tool, not a silent gap.

### `users` (`0002_users.up.sql`)

| Column | Type | Constraints |
|---|---|---|
| `id` | `SERIAL` | `PRIMARY KEY` |
| `name` | `TEXT` | `NOT NULL` |
| `email` | `TEXT` | `NOT NULL`, `UNIQUE` |
| `role` | `TEXT` | `NOT NULL`, `CHECK (role IN ('employee', 'manager'))` |

Seeded: 3 employees (`Arjun Rao`, `Meera Nair`, `Priya Sharma` — the only names that existed
anywhere in the repo already, in the old `ActingAsSwitcher.tsx` stub) + 1 manager (`Ananya Verma`,
invented — no source names one). Emails are invented placeholders
(`firstname.lastname@leavedesk.example`) — deliberately not the imported design's mock email
(`priya.nair@55technologies.com`, a different surname, and UI copy rather than seed data).

### `leave_requests` (`0003_leave_requests.up.sql`)

| Column | Type | Constraints |
|---|---|---|
| `id` | `SERIAL` | `PRIMARY KEY` |
| `employee_id` | `INTEGER` | `NOT NULL`, `REFERENCES users(id)` |
| `leave_type_id` | `INTEGER` | `NOT NULL`, `REFERENCES leave_types(id)` |
| `start_date` | `DATE` | `NOT NULL` |
| `end_date` | `DATE` | `NOT NULL`, `CHECK (end_date >= start_date)` (AC-3, enforced at the data layer, not just in the service) |
| `day_count` | `INTEGER` | `NOT NULL`, `CHECK (day_count > 0)` — always computed server-side, never client-supplied |
| `reason` | `TEXT` | `NOT NULL` |
| `status` | `TEXT` | `NOT NULL DEFAULT 'PENDING'`, `CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED'))` |
| `manager_comment` | `TEXT` | nullable |
| `decided_by` | `INTEGER` | `REFERENCES users(id)`, nullable |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT now()` |
| `decided_at` | `TIMESTAMPTZ` | nullable |

**No separate balance-ledger table.** This table *is* the ledger: a per-employee-per-type balance
is derived on read as `SUM(day_count) WHERE status = 'APPROVED'`, grouped by `employee_id,
leave_type_id` (`apps/api/src/services/leaveRequests.service.ts`'s `getBalancesForEmployee`).
A separate running-counter table would be a second source of truth to keep in sync with this one
on every approve, for no benefit at this scale — an event-sourced ledger (as opposed to deriving
from this table) would only earn its cost if accrual/carry-forward existed, which is an explicit
PRD Could-cut. This closes the "balance ledger shape" question that was open in
`docs/questions.md`.

No secondary indexes exist on this table beyond the primary key — at a fixed, seeded 4-user scale
a sequential scan is cheaper than maintaining one; adding indexes here would be optimizing for a
load this app will never see.

**Approve/reject run inside one transaction**, not a bare read-then-write: `SELECT ... FOR UPDATE`
locks the target row first (this is what makes AC-8 — "already decided" cannot be re-decided —
hold even under two near-simultaneous requests for the same row, rather than relying on an
application-level check-then-act that a race could slip through), then an approval re-checks the
balance (see `docs/api-contracts.md`), then the `UPDATE` runs; any failure rolls the whole
transaction back, leaving the row untouched.

## Test database

`apps/api/src/test/testDb.ts` creates a separate database (`TEST_DATABASE_URL`, defaulting to
`postgres://leavedesk:leavedesk@localhost:5433/leavedesk_test` — same host/port as the project's
own `db` service, just a different database name) and brings it up to date via the same
`applyMigrations()` the CLI uses, so there is exactly one place migration-running logic lives.
`resetTestData()` truncates `leave_requests` between tests while keeping the seeded `users` and
`leave_types` rows stable.
