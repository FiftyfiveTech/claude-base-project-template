# Open questions

Every ambiguity or missing requirement found while writing `docs/prd.md`, `docs/srs.md`, and the
rest of this knowledge base, grouped by area. None of these are answered here — an answer belongs
in the relevant doc once a decision is made, with this list updated to remove the question.

Everything needed to build and test the Must slice has now been resolved (see each doc cited
below); what's left here is genuinely out of this pass's scope — mostly Should/Could-adjacent
questions nobody needs an answer to yet.

## Product

- **Accrual** — the PRD names "accrual and carry-forward" as a Could item (explicitly out of
  scope), but gives no interim rule for how the fixed annual quotas (Casual 10, Sick 6, Earned 12)
  behave before that feature exists — are they simply available in full from day one for every
  seeded employee? (Assumed yes for the Must slice — the seed migration gives every employee the
  full quota immediately — but this is an implementation default, not a sourced rule.)
- **Carry-forward** — same source gap: no rule for whether unused balance lapses or persists
  across a year boundary, even as a placeholder behavior for the Must slice.
- **Leave-year / quota reset cadence** — quotas are stated as annual amounts; no fiscal-year start
  date or reset mechanism is given anywhere in the source material.
- **Item-by-item Could rationale** — the source justifies the Could list as a whole ("cutting the
  Could list is the lesson") but not why each individual item was excluded; not required for
  grading, but worth capturing if a rationale is ever wanted per item.

## Backend

- **Pagination** — resolved for the Must slice: none is implemented. The dataset is fixed at 4
  seeded users and whatever requests they submit, so a full list is always returned
  (`docs/api-contracts.md`). Revisit only if seeding ever grows beyond a handful of users.

## Frontend

- None open — submission form, pending-queue/approve-reject UI, the employee history filter, and
  the AC-4 refusal message format are all resolved in `docs/api-contracts.md` / `docs/design.md`.

## Database

- **Part-days** — named as a Should item; the Must-slice UI deliberately doesn't render a
  Half day / Full day control at all (`docs/design.md`), so no day-count arithmetic decision was
  needed for this pass. Still genuinely open for whenever Should work starts: would day count
  become a decimal, and how would that interact with the `leave_requests.day_count INTEGER` column
  (`docs/database-schema.md`)?
- **Timezone** — resolved by construction rather than by picking one: `start_date`/`end_date` are
  Postgres `DATE` columns with no time-of-day or zone component at all, so there's no "what
  timezone is midnight in" question to answer — SRS §4's inclusive calendar-day count is computed
  directly from the two date strings, never from a zoned instant.

## Design

Resolved by importing `docs/design/Leave Management System.dc.html` — see `docs/design.md` for
the full design and its two reconciliations against the fixed PRD/SRS (cosmetic-only login
screen; Casual/Sick/Earned/Unpaid superset of leave types).
