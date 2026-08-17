# Open questions

Every ambiguity or missing requirement found while writing `docs/prd.md`, `docs/srs.md`, and the
rest of this knowledge base, grouped by area. None of these are answered here — an answer belongs
in the relevant doc once a decision is made, with this list updated to remove the question.

## Product

- **Accrual** — the PRD names "accrual and carry-forward" as a Could item (explicitly out of
  scope), but gives no interim rule for how the fixed annual quotas (Casual 10, Sick 6, Earned 12)
  behave before that feature exists — are they simply available in full from day one for every
  seeded employee?
- **Carry-forward** — same source gap: no rule for whether unused balance lapses or persists
  across a year boundary, even as a placeholder behavior for the Must slice.
- **Leave-year / quota reset cadence** — quotas are stated as annual amounts; no fiscal-year start
  date or reset mechanism is given anywhere in the source material.
- **Item-by-item Could rationale** — the source justifies the Could list as a whole ("cutting the
  Could list is the lesson") but not why each individual item was excluded; not required for
  grading, but worth capturing if a rationale is ever wanted per item.
- **Does the "acting as" switcher's seeded-user set include the manager?** The PRD/SRS both
  require "3 seeded employees + 1 manager" who can all be switched between (AC-1). The current
  frontend stub (`ActingAsSwitcher.tsx`) lists only 3 employee names with no manager option. Is
  the manager meant to be part of the same switcher list, and if so what identifies them as the
  manager (a role field, a separate list)?

## Backend

- **Endpoint design** — no route paths, request/response payload shapes, or status codes exist
  yet for: submitting a request, listing/approving/rejecting the pending queue, or reading
  history. `docs/api-contracts.md` documents only the one endpoint that exists (`GET /health`).
- **How is the acting user identified on a request?** There is no auth. A comment in
  `ActingAsSwitcher.tsx` mentions "the `x-acting-user` header it will drive" as a future
  direction, but this is a code comment, not a decision recorded in any doc — is a custom header
  the intended mechanism, and if so what value does it carry (a user ID? a name?)?
- **Pagination** — is the manager's pending queue / history view expected to page, or is "3
  employees" small enough that a full list is always returned?
- **Test framework** — the new Constraints section in `CLAUDE.md` requires test-driven
  development for every feature, but no test runner is configured in `apps/api` (no dependency,
  no script). Which one (e.g. `node:test`, Vitest, Jest) hasn't been decided.

## Frontend

- **Does the employee's own history view support a status filter, or is filtering manager-only?**
  PRD Must item 5 reads "History list — employee sees own requests; manager sees the team's,
  filterable by status," which is ambiguous about scope. SRS AC-9 attaches "filterable to a
  single status" only to the manager's view — but this isn't stated definitively as
  employee-excluded, just not mentioned for the employee side.
- **Submission form design** — no field-level UX has been decided (date picker component, how a
  refusal message from AC-3/AC-4 is displayed inline vs. as a toast/banner, etc.).
- **Pending queue and approve/reject UI** — no interaction design exists for how a manager
  reviews a request, enters an optional comment, and confirms approve/reject.
- **Test framework** — same gap as Backend: `apps/web` has no test runner configured, and TDD is
  now a required workflow.

## Database

- **Employees/manager table** — no schema exists for representing the 3 seeded employees and 1
  manager (fields, how "manager" is distinguished from "employee", how/when they're seeded).
- **Leave request table** — no schema exists for the request itself (status enum representation,
  foreign key to `leave_types`, foreign key to the (not-yet-existing) employee table, comment
  field for rejection, timestamps).
- **Balance ledger shape** — Must item 4 requires "a balance ledger per user per type," but
  whether that's a running counter column (updated on approval) or an append-only ledger of
  entries (derived balance) has not been decided. This affects both the schema and how rejection
  correctly leaves the balance "unchanged" (AC-7).
- **Part-days** — named as a Should item; no column/representation has been considered for a
  half-day even as a future-proofing question (e.g., would day count need to become a decimal?).
- **Timezone** — no timezone is specified for `start_date`/`end_date` storage or comparison,
  which matters for the inclusive calendar-day-count rule in `docs/srs.md` Section 4.

## Design

- **No design system beyond ad hoc Tailwind utilities exists.** Is that an intentional minimalist
  choice for this project, or a placeholder expected to be replaced with a token/spacing/type
  scale before the Must slice ships?
- **How does the UI distinguish "acting as an employee" from "acting as the manager"** once a
  manager exists in the switcher — a different layout/route, or the same page with conditional
  sections?
- **No wireframe or mockup exists** for the submission form, pending queue, or history list — see
  the corresponding Frontend/Product questions above; the visual design for all three Must-slice
  screens is undecided.
