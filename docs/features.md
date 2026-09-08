# Features

Feature list and IDs are taken from `docs/prd.md` (Must/Should/Could) and `docs/srs.md`
(acceptance criteria). Status is assessed against the actual code in `apps/api` and `apps/web`
as of this writing.

## Must — the graded vertical slice

| # | Feature | Acceptance criteria | Status |
|---|---|---|---|
| 1 | Seeded users with an "acting as" switcher; no real authentication | AC-1 | **Done.** `POST /auth/login` + `x-acting-user` header (`docs/api-contracts.md`); `LoginPage.tsx`, 4 seeded users (`0002_users`). Covered by unit, integration, and e2e tests. |
| 2 | Employee submits a leave request: type, start date, end date, reason | AC-2, AC-3, AC-4 | **Done.** `POST /leave-requests`; `ApplyLeaveModal.tsx`. Refusal message format fixed in `docs/api-contracts.md`. |
| 3 | Manager sees a pending queue and approves or rejects, with an optional comment | AC-5, AC-6, AC-7, AC-8 | **Done.** `GET /leave-requests?scope=team`, `POST .../approve`, `POST .../reject`; `ApprovalsPage.tsx` + `ConfirmModal.tsx`. Atomic transition closes the AC-8 race; role-gated server-side. |
| 4 | Balance ledger per user per type; approval decrements, rejection does not | AC-6, AC-7 | **Done.** `GET /me/balances`, derived from `leave_requests` (no separate ledger table — `docs/database-schema.md`). 4 leave types: Casual/Sick/Earned keep their SRS quotas, Unpaid has none (`docs/srs.md` §3). |
| 5 | History list — employee sees own requests; manager sees the team's, filterable by status | AC-9 | **Done.** `scope=mine`/`scope=team` + symmetric `status` filter; `DashboardPage.tsx`/`ProfilePage.tsx` history, `ApprovalsPage.tsx` filter. |

## Should — only after Must is tested, documented, and reviewed

| Feature | Status |
|---|---|
| Cancel a pending request | Not started — gated behind Must per `docs/prd.md`. |
| Overlap detection against the acting user's existing pending/approved requests | Not started — gated behind Must. |
| Half-day requests | Not started — gated behind Must. |
| In-app status badge or count | Not started — gated behind Must. |

## Could — explicitly out of scope

Calendar/team-availability view, accrual and carry-forward, pro-rata joiners, multi-level
approval chains, delegation while a manager is away, holiday calendars and region-specific
policy, email or push notification, real authentication/SSO/RBAC beyond employee-vs-manager,
deployment. Per `docs/prd.md`, these are discussion topics, not a backlog — no work is planned
against them.

## Foundation / scaffolding (not a PRD feature, but built)

| Item | Status |
|---|---|
| Health check (`GET /health`) | Done. |
| Migration tooling (`db:migrate`, `db:rollback`) | Done. |
| Docker Compose stack (`db`, `api`, `web`) | Done. |
| Test suites (Vitest ×2, one supertest integration spec, one Playwright e2e spec) | Done. |
