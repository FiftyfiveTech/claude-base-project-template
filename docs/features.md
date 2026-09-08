# Features

Feature list and IDs are taken from `docs/prd.md` (Must/Should/Could) and `docs/srs.md`
(acceptance criteria). Status is assessed against the actual code in `apps/api` and `apps/web`
as of this writing.

## Must — the graded vertical slice

| # | Feature | Acceptance criteria | Status |
|---|---|---|---|
| 1 | Seeded users with an "acting as" switcher; no real authentication | AC-1 | **Design decided, not built.** `docs/design.md` fixes this as a cosmetic login screen (email selects the seeded user; password unchecked). The current `ActingAsSwitcher.tsx` stub predates the design and isn't wired to it yet — no route, no seeded employees/manager in the database. See `docs/questions.md` (Backend) for the still-open wire mechanism. |
| 2 | Employee submits a leave request: type, start date, end date, reason | AC-2, AC-3, AC-4 | **Design decided, not built.** `docs/design.md` — Apply-for-Leave modal. No route, service, or table exists yet. |
| 3 | Manager sees a pending queue and approves or rejects, with an optional comment | AC-5, AC-6, AC-7, AC-8 | **Design decided, not built.** `docs/design.md` — Approvals screen + Confirm modal. No route, service, or table exists yet. |
| 4 | Balance ledger per user per type; approval decrements, rejection does not | AC-6, AC-7 | **Design decided, not built.** `docs/design.md` — Dashboard/Profile balance line. Only the `leave_types` reference table exists (now 4 types per `docs/srs.md` §3, only 3 are migrated); there is no per-user balance table. |
| 5 | History list — employee sees own requests; manager sees the team's, filterable by status | AC-9 | **Design decided, not built.** `docs/design.md` — Dashboard/Profile history, Approvals status filter. No route, service, or table exists yet. |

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
