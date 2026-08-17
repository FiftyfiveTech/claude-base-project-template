# Design

Source: actual UI code in `apps/web/src`. No design documents, wireframes, or style guide exist
anywhere in the repository — the sections below cover only what the code currently shows.
Everything the product needs but has no built UI for is listed under "Not yet designed" rather
than guessed at.

## Visual language (as implemented)

- Tailwind v4, utility classes written directly in JSX — no separate design-token file or theme
  config beyond Tailwind's defaults (`apps/web/src/index.css` is just `@import "tailwindcss";`).
- Color usage observed in code: `slate` for neutral text/borders/backgrounds, `emerald` for a
  success state, `red` for an error state (`ApiStatus.tsx`).
- Layout: a single centered column, `max-w-2xl`, with a `header` (title + acting-as switcher) and
  a `main` content area (`App.tsx`).

## Component inventory (as implemented)

| Component | File | Role |
|---|---|---|
| `App` | `apps/web/src/App.tsx` | Page shell: header (title + `ActingAsSwitcher`) + `main` (`ApiStatus`). |
| `ActingAsSwitcher` | `apps/web/src/components/ActingAsSwitcher.tsx` | Dropdown stub for switching the acting user. Local state only, not wired to the network. Lists 3 hardcoded employee names; no manager option. |
| `ApiStatus` | `apps/web/src/components/ApiStatus.tsx` | Polls `GET /health` every 3s, renders a loading/success/error state with color-coded panels. |

## Feature → component mapping

Only feature 1 (acting-as switcher) has any UI built, and it's a non-functional stub (see
`docs/features.md`). No UI exists yet for: submitting a leave request, the manager's pending
queue, approve/reject actions with a comment, the balance ledger display, or the history list
(employee or manager view). None of these have a component, page, or interaction design decided.

## Not yet designed

- Layout/navigation once more than one screen exists (currently a single page).
- The leave-request submission form (fields, validation display, date picker choice).
- The manager's pending-queue view and its approve/reject/comment interaction.
- The balance ledger display (per type, per employee).
- The history list and its status filter control (mentioned for the manager's view in AC-9).
- Any manager identity/selection in the acting-as switcher (see `docs/questions.md`).
- A design system beyond ad hoc Tailwind utility classes (spacing scale, typography scale,
  reusable components) — none is documented or established in code beyond the three
  colors/components above.
