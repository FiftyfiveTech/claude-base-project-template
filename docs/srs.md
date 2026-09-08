# System Requirements Specification — LeaveDesk

Source: bootcamp material, "Projects & Capstone" (`modules/bc/projects.html`), Must/Should/Could
scope table and the nine acceptance criteria. Every statement below traces to that source; where
the source is silent, no rule is assumed (see Open questions).

## 1. Acceptance criteria (testable statements)

| ID | Statement |
|---|---|
| AC-1 | The system shall allow the acting user to be switched between the 3 seeded employees and the manager without a login flow. Switching the acting user shall change the visible data to that user's data. |
| AC-2 | The system shall allow an employee to submit a leave request with type, start date, end date, and reason. On submission the request shall appear with status `PENDING`. |
| AC-3 | The system shall refuse a request whose end date precedes its start date, shall display a message explaining the refusal, and shall not persist the request. |
| AC-4 | The system shall refuse a request whose day count exceeds the acting user's remaining balance for that leave type, and the refusal message shall name the shortfall. |
| AC-5 | The manager's pending queue shall show every `PENDING` request from the seeded employees and nothing else. An employee shall never see another employee's request in any view. |
| AC-6 | Approving a `PENDING` request shall set its status to `APPROVED` and shall decrement that employee's balance for that leave type by the request's day count. |
| AC-7 | Rejecting a `PENDING` request shall set its status to `REJECTED`, shall record the manager's comment when one is given, and shall leave the employee's balance unchanged. |
| AC-8 | A request already in status `APPROVED` or `REJECTED` shall not be approved or rejected again. |
| AC-9 | The employee's history view shall list that employee's requests with type, dates, day count, and status. The manager's view shall list the team's requests and shall be filterable to a single status. |

## 2. Request lifecycle

```
employee submits
      │
      ▼
   PENDING
    /     \
 manager    manager
 approves   rejects
   /           \
  ▼             ▼
APPROVED     REJECTED
```

- Every leave request moves through exactly three states: `PENDING`, `APPROVED`, `REJECTED`.
- `PENDING` is the only non-terminal state; it transitions to `APPROVED` or `REJECTED` on manager
  action.
- `APPROVED` and `REJECTED` are terminal states and cannot be re-opened or transitioned further
  (AC-8).

## 3. Leave-type quotas

Per employee, per leave type, annually:

| Leave type | Quota (days) |
|---|---|
| Casual | 10 |
| Sick | 6 |
| Earned | 12 |
| Unpaid | No quota (unlimited) |

`Unpaid` was added when reconciling the imported design (`docs/design.md`) against this table —
the design's Apply-for-Leave form only offers Casual/Unpaid, while this section originally fixed
only Casual/Sick/Earned. Resolved as a superset: Casual/Sick/Earned keep their fixed quotas above,
and Unpaid is tracked (it appears in balance/history views) but never refused for exceeding a
balance (AC-4 does not apply to it). See `docs/questions.md` (Database) for how "no quota" is
represented at the schema level.

- Approving a request decrements the balance for that employee and leave type by the request's
  day count (AC-6). For Unpaid, there is nothing to decrement against a quota, but the request
  still moves through the same PENDING → APPROVED/REJECTED lifecycle and still counts toward the
  employee's "days taken" for that type.
- Rejecting a request leaves the balance unchanged (AC-7).
- A request is refused if its day count exceeds the acting user's remaining balance for that type,
  and the refusal names the shortfall (AC-4).

## 4. Day-count rule

Day count is calendar days from start date to end date, inclusive (i.e., a request starting and
ending on the same date counts as 1 day). This rule applies uniformly wherever day count is used:
request submission validation (AC-4) and balance decrement on approval (AC-6).

## 5. Visibility rules

- An employee sees only their own requests, in their own history view (AC-5, AC-9).
- The manager's pending queue shows every `PENDING` request from the seeded employees and nothing
  else (AC-5).
- The manager's history view lists the team's requests and can be filtered to a single status
  (AC-9).

## Open questions

The source is silent on the following. No rule is assumed for any of them:

- **Accrual** — no accrual schedule is given for how the annual quotas (Section 3) are earned or
  become available over the year.
- **Carry-forward** — no rule is given for whether unused balance carries into the next year or
  lapses.
- **Part-days** — half-day requests are named as a Should item, but no rule is given for how a
  half-day is represented or how it affects the day-count arithmetic in Section 4.
- **Timezone** — no timezone is specified for start/end dates or for the moment a day is
  considered to begin or end.
- **Leave-year boundary** — quotas are annual, but no fiscal-year start date, reset mechanism, or
  behavior for a request spanning a year boundary is given.
- **Reason field constraints** — a reason is required on submission (AC-2), but no length, format,
  or content validation is specified.
