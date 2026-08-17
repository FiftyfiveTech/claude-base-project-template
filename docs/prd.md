# Product Requirements Document — LeaveDesk

Source: bootcamp material, "Projects & Capstone" (`modules/bc/projects.html`), Must/Should/Could
scope table and the nine acceptance criteria. This document restates that material; it does not
add requirements the source does not state.

## 1. Problem

A leave request system: employees submit leave requests; a manager approves or rejects them.
Day count is calendar days from start to end, inclusive.

## 2. Users

- 3 seeded employees + 1 manager.
- No login flow — an "acting as" switcher changes who the current user is.
- No user creation, no registration.

The tech stack, architecture, data store, UI design, and test framework are implementation
decisions, not product requirements — the source leaves these to the builder, made with Claude
and defended in review.

## 3. Definition of done

The Must slice works: submit, approve/reject, balance ledger, history. All 9 acceptance criteria
pass. It is tested, documented, and reviewed.

Should work only starts after Must is tested, documented, and reviewed.

## 4. Scope — Must / Should / Could

| Tier | # | Item |
|---|---|---|
| **Must** — the graded vertical slice | 1 | Seeded users with an "acting as" switcher; no real authentication |
| **Must** | 2 | Employee submits a leave request: type, start date, end date, reason |
| **Must** | 3 | Manager sees a pending queue and approves or rejects, with an optional comment |
| **Must** | 4 | Balance ledger per user per type; approval decrements, rejection does not |
| **Must** | 5 | History list — employee sees own requests; manager sees the team's, filterable by status |
| **Should** — only after Must is tested, documented, and reviewed | — | Cancel a pending request |
| **Should** | — | Overlap detection against the acting user's existing pending/approved requests |
| **Should** | — | Half-day requests |
| **Should** | — | An in-app status badge or count |
| **Could** — explicitly out of scope; discussion topics, not code | — | Calendar / team-availability view |
| **Could** | — | Accrual and carry-forward |
| **Could** | — | Pro-rata joiners |
| **Could** | — | Multi-level approval chains |
| **Could** | — | Delegation while a manager is away |
| **Could** | — | Holiday calendars and region-specific policy |
| **Could** | — | Email or push notification |
| **Could** | — | Real authentication, SSO, or RBAC beyond employee-vs-manager |
| **Could** | — | Deployment |

### 4.1 In scope now (Must)

Items 1–5 above. This is the graded vertical slice; features and acceptance criteria are fixed
so facilitators can grade against a shared bar.

### 4.2 In scope later, gated (Should)

Cancel-pending, overlap detection, half-day requests, and an in-app status badge/count. Per the
source, work on these does not start until the Must slice is tested, documented, and reviewed.

### 4.3 Out of scope (Could)

Calendar/team-availability view, accrual and carry-forward, pro-rata joiners, multi-level approval
chains, delegation while a manager is away, holiday calendars and region-specific policy, email or
push notification, real authentication/SSO/RBAC beyond employee-vs-manager, and deployment.

## 5. Why the Could items were cut

Per the source: cutting the Could list is itself the lesson. Presenting the Could items is an act
of planning — it demonstrates domain understanding and deliberate scope decisions. It is
explicitly *not* a list of things there wasn't time for. The source gives this rationale at the
list level; it does not give an item-by-item justification for each Could entry, so none is
invented here (see Open questions).

## Open questions

The source is silent on the following. No rule is assumed for any of them; they are called out
here rather than decided:

- **Accrual and carry-forward** — named as a Could item (out of scope for the Must slice), but the
  source gives no interim rule for how the fixed annual quotas (Casual 10, Sick 6, Earned 12,
  see `docs/srs.md`) behave across a year boundary in the meantime.
- **Carry-forward of unused balance** — same as above; no rule given for whether unused days lapse
  or persist.
- **Part-day requests** — named as a Should item, but no rule is given for how a half-day affects
  day-count arithmetic, even for future implementation.
- **Timezone** — no timezone is specified for what "a day" or "start/end date" means; the source
  states day count as calendar days inclusive but not the timezone the calendar is anchored to.
- **Leave-year / quota reset cadence** — quotas are stated as annual amounts, but no fiscal-year
  start date or reset mechanism is given.
- **Item-by-item rationale for each Could cut** — the source justifies the Could list as a whole
  (see Section 5) but does not explain why each individual item was excluded.
