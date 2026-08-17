# Database schema

Source: `apps/api/migrations/` (actual applied schema) and `apps/api/src/db/` (migration
tooling behavior). Postgres 16, no ORM — raw SQL via `pg`.

## Migration conventions

- Plain SQL file pairs: `NNNN_name.up.sql` / `NNNN_name.down.sql`, applied in filename order.
- Applied migrations are tracked in a `schema_migrations` table (`name TEXT PRIMARY KEY`,
  `applied_at TIMESTAMPTZ NOT NULL DEFAULT now()`), created automatically by
  `apps/api/src/db/migrate.ts` if it doesn't exist.
- Each migration runs inside a single transaction (`BEGIN`/`COMMIT`, `ROLLBACK` on error) —
  `apps/api/src/db/migrate.ts`, `apps/api/src/db/rollback.ts`.
- `npm run db:rollback` reverts only the single most-recently-applied migration (by
  `applied_at DESC LIMIT 1`), running its paired `.down.sql`.
- The next migration is numbered `0002_*`. A migration file that has already been applied
  anywhere must never be edited — this is an explicit project rule, not inferred.
- Migrations run automatically on container start via `apps/api/docker-entrypoint.sh`
  (`node dist/db/migrate.js` before `node dist/server.js`).

## Tables that exist today

### `leave_types` (`0001_leave_types.up.sql`)

| Column | Type | Constraints |
|---|---|---|
| `id` | `SERIAL` | `PRIMARY KEY` |
| `name` | `TEXT` | `NOT NULL`, `UNIQUE` |
| `default_days_per_year` | `INTEGER` | `NOT NULL`, `CHECK (default_days_per_year >= 0)` |

Seeded rows (matches the quotas in `docs/srs.md` Section 3 exactly):

| name | default_days_per_year |
|---|---|
| Casual | 10 |
| Sick | 6 |
| Earned | 12 |

`0001_leave_types.down.sql` is `DROP TABLE IF EXISTS leave_types;`.

## Schema not yet designed

`docs/prd.md` and `docs/srs.md` require domain concepts with no table yet: employees, the
manager, leave requests (with status `PENDING`/`APPROVED`/`REJECTED`), and a per-user-per-type
balance ledger. No migration for any of these exists, and no decision has been made about their
shape (e.g., whether balance is a running counter or a derived/event-sourced ledger, how the 3
seeded employees + 1 manager are represented and seeded, foreign-key relationships to
`leave_types`). These are tracked in `docs/questions.md` under Database rather than assumed here.
