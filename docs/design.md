# Design

Source: `docs/design/Leave Management System.dc.html` (a Claude Design "design component" —
self-contained HTML + template + JS logic, rendered by the runtime in `docs/design/support.js`),
imported from `https://claude.ai/design/p/74b38deb-5237-4d1d-bb64-3a3054b9f752`. This file is the
**authoritative design to implement**. Everything below is read directly from its markup/logic —
no part of it is guessed at.

`docs/design/Leave Management System Design/_ds/fifty-five-leave-design-system-*/` is a separate,
broader design-system bundle (oxblood/Manrope branding, a team calendar, admin roster upload,
mobile bottom-nav) that was also present in the design folder. It is kept as background reference
only — it is **not** the file this task named, its visual language (color palette, font, radius
scale) does not match `Leave Management System.dc.html`, and several of its screens (team
calendar, admin setup) are explicit PRD Could-cut items. Where the two disagree, the `.dc.html`
file wins.

## Two conflicts with the fixed PRD/SRS, and how they were resolved

Importing the design surfaced two places where it conflicts with acceptance criteria that
`docs/prd.md`/`docs/srs.md` state are fixed for grading. Both were raised with the project owner
directly (not guessed at) and resolved as follows:

1. **Login screen vs. AC-1 ("no login flow... no real authentication").** The design's login
   screen is implemented, but as a **cosmetic front door only** — it is not real authentication.
   Typing a seeded employee's email (any password) signs in as that employee; there is no password
   hash, no session token, no credential check against a store. Functionally this is the "acting
   as" switcher from `docs/prd.md` Must #1, wearing the design's sign-in form. See
   `docs/api-contracts.md` / `docs/questions.md` for how this gets implemented at the API layer
   (still open — a Step 2 decision).
2. **Leave types: design shows Casual/Unpaid only; SRS fixes Casual(10)/Sick(6)/Earned(12).**
   Resolved as a **superset**: the app implements all four types. Casual, Sick, and Earned keep
   the SRS's fixed quotas; Unpaid is added as a fourth type with no quota (unlimited, tracked but
   never refused for exceeding a balance). `docs/srs.md` Section 3 has been updated to record
   Unpaid. The leave-type `<select>` in the Apply-for-Leave modal gets two more `<option>`s (Sick,
   Earned) beyond what the raw design file shows.

Both decisions are now settled — they are not re-litigated in `docs/questions.md`.

## Visual language (as implemented in the `.dc.html`)

Design tokens are CSS custom properties on `:root`, defined once in the file's `<helmet>`:

| Token | Value | Used for |
|---|---|---|
| `--background` | `#FAFAFA` | Page background |
| `--surface` / `--surface-2` | `#FFFFFF` / `#F3F4F6` | Cards, hover fills |
| `--line` / `--line-2` | `#E5E7EB` / `#F0F1F3` | Borders, row dividers |
| `--ink` / `--body` / `--muted` | `#111827` / `#374151` / `#6B7280` | Text hierarchy (headings / body / secondary) |
| `--accent-fill` / `--on-accent` | `#2563EB` / `#FFFFFF` | Primary buttons, active nav, focus |
| `--error-text` / `--error-fill` | `#B91C1C` / `#FEE2E2` | Rejected status, validation errors |
| `--success` | `#15803D` | Approved status |
| `--warning` | `#B45309` | Pending status |
| `--info` | `#1D4ED8` | Hover state on the primary accent |
| `--radius` / `--radius-full` | `8px` / `999px` | Controls/cards / pills, avatars |
| `--shadow-overlay` | `0 4px 16px rgba(17,24,39,0.12)` | Modals, dropdowns |
| durations | 100ms press / 150ms modal / 200ms toast | Interaction feedback, all disabled under `prefers-reduced-motion` |

Typography: Inter (400/500/600) loaded from Google Fonts, 14px/20px base body size. No second
type family (unlike the reference bundle's Manrope/Inter split).

Layout: a sticky 64px header (logo mark, nav, bell, avatar menu) + a `max-width: 1440px` centered
`<main>`. Two responsive breakpoints drive layout switches in the logic (`w >= 768` and
`w >= 1024`): the requests/approvals table collapses from a grid table to stacked cards below
768px, and per-row approve/reject buttons collapse into a "⋯" menu below 1024px.

## Screens (as implemented)

| Screen | Role visibility | Notes |
|---|---|---|
| **Login** | Everyone, signed out | Email + password form. Cosmetic only — see conflict #1 above. Shows an inline error banner on failure. |
| **Dashboard** | Employee | Balance summary line ("Casual: 9/12 remaining · Unpaid: 2 days taken"), "Apply for Leave" button, own-requests table/cards with Cancel on pending rows. Loading (skeleton rows), empty, and error states are all designed. |
| **Approvals** | HR admin (= the PRD's "manager" role — see naming note below) | Pending/actioned counters, a status filter `<select>` (Pending/Approved/Rejected/Cancelled/All), a queue table/cards with per-row Approve/Reject. Loading/empty/error states designed. |
| **Profile** | Both roles | Read-only details (name, email, department, leave balance), an editable contact-info form (phone, emergency contact) with Save, and a read-only leave history list. |
| **Apply for Leave** (modal) | Employee | Leave-type select, Full day/Half day duration radio group, start/end date inputs (end date hidden for Half day), inline date-range validation, optional reason textarea. |
| **Confirm** (modal) | Both, contextual | Reused for cancel (employee), approve (HR admin), reject (HR admin, requires a reason). Reject's confirm button stays disabled until a reason is typed — matches SRS AC-7 ("shall record the manager's comment when one is given" — the design makes it required for reject specifically, stricter than the SRS wording; not a conflict, just an implementation choice to flag if the grading rubric expects optional). |
| **Toast** | Both | Auto-dismisses after 5.2s, pauses on hover, one at a time. |

Role naming: the design calls the approver-side role "HR admin"; `docs/prd.md`/`docs/srs.md` call
it "manager." Same role, different label — implement the domain/API using "manager" (matches the
fixed SRS wording) and treat "HR admin" as this screen's display copy only.

## Component inventory (design → implementation mapping)

| Design element | Maps to PRD/SRS feature |
|---|---|
| Login form (cosmetic) | Must #1 — acting-as switcher (AC-1) |
| Apply-for-Leave modal | Must #2 — submit a request (AC-2, AC-3, AC-4) |
| Approvals queue + Approve/Reject confirm modals | Must #3 — pending queue, approve/reject with comment (AC-5, AC-6, AC-7, AC-8) |
| Dashboard balance line, Profile "Leave balance" | Must #4 — balance ledger per user per type (AC-6, AC-7) |
| Dashboard requests table, Profile leave history, Approvals queue + status filter | Must #5 — history list, filterable by status for the approver (AC-9) |
| Cancel button on pending dashboard rows | Should — cancel a pending request (not started until Must ships) |
| Apply modal's Half day / Full day radio | Should — half-day requests (UI exists; day-count arithmetic for half days is still an open question, see `docs/questions.md`) |
| Notification bell + dropdown | Decorative only in this pass — no backend notification feature is planned (PRD Could-cuts "email or push notification"; an in-app-only bell reading from existing request data is not itself out of scope, but nothing wires it up yet) |

## Not yet designed

- The exact API-layer mechanism for the cosmetic login (what the client sends, what identifies
  the acting user on subsequent requests) — tracked in `docs/questions.md` (Backend).
- Day-count arithmetic for Half day requests (SRS Section 4 defines only full calendar days) —
  tracked in `docs/questions.md` (Product/Database).
- How "Unpaid" (no quota) is represented at the schema level given `leave_types.default_days_per_year`
  is `NOT NULL CHECK (>= 0)` — tracked in `docs/questions.md` (Database).
- Overlap detection UI (Should item) — no design exists for surfacing an overlap refusal.
- Any second theme (dark mode) — the `.dc.html` is light-only; the broader reference bundle's dark
  palette is not part of the authoritative file.
