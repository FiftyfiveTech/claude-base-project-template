# Fifty-five Leave — design system

The design system for **Fifty-five Leave**, the internal leave-management web app used by every employee, manager and administrator at Fifty-five. Built by Fiftyfive Technologies.

One app, three roles:

- **Employees** check a balance, request days, and track what they asked for.
- **Managers** clear an approval queue and read their team's coverage.
- **Administrators** configure leave types, upload the roster, and set opening balances.

Surfaces: sign-in · employee dashboard · manager approval queue · team absence calendar · admin setup. Responsive web — desktop-first for managers and admins, and it has to work cleanly in a phone browser for everyone else. English, sentence case, one company, one time zone, one leave year (January to December). Light and dark are both required and both hand-tuned.

## Sources

This system was built from a **written art-direction brief only**. No codebase, Figma file, screenshots or slide deck were attached, and there is no external repository to sync against. Everything here — tokens, components, screens, copy — is authored to that brief. If a Figma library or the production repo exists, attach it and the system should be reconciled against it; the source wins over anything invented here.

Two substitutions to be aware of, both flagged for replacement:

- **Fonts.** No binaries were supplied. Manrope (display) and Inter (everything else) load from Google Fonts in `tokens/fonts.css`. Swap for local `@font-face` rules when licensed files land.
- **Icons.** No icon set was supplied. `components/icon/Icon.jsx` carries path data derived from **Lucide** (ISC licence) — one 24px grid, 2px stroke, round caps, nothing filled. Replace the path map wholesale if the company has its own set.

There is **no logo mark**. The brief says not to invent one, so the wordmark in `assets/logo.svg` is simply the name set in Manrope 700 at −1.2px tracking, coloured with the primary. `assets/logo-dark.svg` is the same wordmark on the dark canvas.

---

## Design principles

1. **The answer is the hero.** Every screen leads with the one number the visiting role came for — balance remaining, pending count, coverage. It is set large and in weight, above the fold, before any table or form.
2. **Status is a pill, never a paragraph.** Colour and label travel together, on the row, in a full-radius tile.
3. **Hierarchy comes from weight, not tint.** 400 → 600 → 700 and size do the work. Body text stays one neutral colour in every section.
4. **Colour is scarce and load-bearing.** One primary-coloured action per fold. The only other primary marks are the active nav indicator and today's date.
5. **Flat.** Cards and rows sit on the canvas. The modal on a scrim is the only elevated surface in the product.
6. **Friction where it protects a decision.** Approving, declining, importing a roster and submitting an overlapping request all confirm. Reading history does not.
7. **Numbers carry basis.** A balance is never bare: entitled, used and remaining ship together.
8. **Every component has empty, loading and error states**, and each of them says what to do next.

---

## Content fundamentals

**Voice.** Calm, plain, second person. The app talks to the person in front of it ("your balance", "waiting on you") and refers to colleagues by first name where it is natural ("Ravi has it now"). It never refers to itself as "we" except when apologising for its own failure ("We couldn't submit that").

**Casing.** Sentence case everywhere — buttons, headings, labels, table headers, toasts. The only uppercase is a single ~12px bold-caps section label per section ("THIS MONTH", "WAITING ON YOU", "AWAY THIS WEEK"), used at most once per block.

**No emoji.** Ever. No exclamation marks either, apart from nothing — there are none in this system.

**Numbers.** Days are written as numerals with one decimal only when needed: `12.5 days left`, `5 days`, `0.5 days`. Dates are written the way a person says them: `12 – 16 August`, `Sat 15 Aug`, never `12/08/2026`.

**Labels are verbs.** Buttons name the action they perform and the confirm button in a modal repeats that verb: "Submit request", "Approve", "Import 214 employees". Never "OK", "Yes", "Confirm" or "Submit" alone.

### Before and after

| Situation | Before | After |
| --- | --- | --- |
| Validation error | "Invalid date range." | "These dates overlap a request you already have — check your history before submitting." |
| Approval confirmation | "Are you sure?" | "Priya will be marked away 12 – 16 August and her balance drops to 7 days. She'll be notified straight away." |
| Empty approval queue | "No records found." | "You're all caught up. Nothing is waiting on you — new requests land here the moment your team submits them." |
| Upload failure | "Upload failed (error 422)." | "Row 14 has no email address. Add it and upload the file again." |

Rules behind those: an error names the cause **and** the fix. A confirmation states the consequence, not the question. An empty state is an invitation with a next step. A failure never shows a code without a sentence.

---

## Visual foundations

**Colour.** Warm neutrals, cream chrome, a single saturated brand colour. Primary is a deep oxblood `#540804`, pressed `#81171b` — considered rather than urgent, which suits a submit/approve decision. It appears on exactly two things: the primary button, and the active nav indicator. Everything else is neutral. Status colours (`pending` amber, `approved` deep green, `declined` red) live only inside pills. Calendar bars use a separate five-colour leave-type ramp (`--c-leave-*`), which encodes *type*, never status. Never hard-code a hex; read the token.

**Dark mode** is hand-tuned, not inverted. The canvas is warm charcoal `#1a1a17`, not blue-black. The primary lifts to `#b8443b` so white clears AA on it. Status pills keep dark tiles with light ink rather than swapping fore and background. Hairlines soften rather than brighten.

**Type.** One family in two cuts: Manrope for the display and heading-xl tiers, Inter for everything else. There is no serif in this system. The −1.2px negative tracking on display and heading-xl is part of the voice and stays. Scale: display 44/700, heading-xl 28/700, heading-lg 22/600, heading-md 18/600, body 16/400, body-strong 16/600, small 14, caption 12.

**Spacing.** 8px base — 4 · 8 · 12 · 16 · 24 · 32 — with 64px between major sections and 8px gutters in row and card lists. Content max-width holds at 1120px on desktop; on mobile everything goes full-width and stacks.

**Radius.** 16px for buttons, inputs and request/balance cards. 32px for large summary tiles and modals. Full radius for status pills, filter chips, search bars and avatars. **No sharp corners exist in the system.**

**Backgrounds.** Flat fills only. White canvas, `--surface-soft` for weekend cells, `--surface-card` cream for balance tiles, summary tiles, empty states and approval rows. No gradients, no textures, no patterns, no photography, no full-bleed imagery. Illustration appears only inside empty states, and even there it is a single line icon on a disc, not a scene.

**Borders and elevation.** Hairlines (`--hairline`, 1px) separate rows and sections; that is the primary structuring device. Inputs carry a 1px ash border. There are **no shadows on cards or rows** — the system is flat. The only two shadow tokens are `--elevation-modal` and `--elevation-toast`, and they exist for exactly those two surfaces.

**Focus.** The signature double ring: a 1–2px ink inner border plus a soft `--focus-outer` blue outer ring at ~40% opacity. Always visible, never removed, never replaced by a colour change alone.

**Hover and press.** Buttons deepen their fill on press (`--action-primary-pressed`) over 160ms — no scale, no glow, no lift. Ghost and outline controls fill with `--surface-card` on press. Rows do not animate on hover; they change the cursor and nothing else. Filter chips invert to solid ink when active.

**Transparency and blur.** One use only: the modal scrim, `rgba(38,38,34,0.55)` in light and `rgba(0,0,0,0.68)` in dark. No frosted glass, no translucent panels, no backdrop filters.

**Motion.** 160ms for presses, 320ms for sheets and modals, `cubic-bezier(0.2, 0, 0.2, 1)`. Never a bounce, never an overshoot. All of it off under `prefers-reduced-motion`.

**Cards.** A card is a cream fill at 16px (or 32px for summary tiles) with padding of 24–32px and no border and no shadow. A row is not a card: it is content with a hairline underneath.

---

## Iconography

One line family, 24px grid, 2px stroke, round caps and joins, nothing filled. The set is derived from **Lucide** and lives as path data in `components/icon/Icon.jsx` — see the substitution note above. Icons inherit `currentColor` and are never tinted to signal status; the pill does that. The only "filled" thing in the whole interface is the active bottom-nav indicator, which thickens its stroke to 2.4 rather than filling.

Emoji are never used. Unicode characters are not used as icons; the only typographic marks that carry meaning are the en dash in date ranges (`12 – 16 August`) and the middle dot separating metadata (`Annual leave · 5 days`).

Available glyphs: calendar, check, x, chevronDown/Up/Left/Right, search, filter, upload, download, home, file, users, inbox, plus, alert, info, clock, checkCircle, logOut, sun, moon, trash, sliders, arrowRight, bell.

---

## Accessibility floor

- WCAG 2.1 **AA** contrast on all text and on the primary fill in both themes.
- A visible focus ring on every interactive element — the double ring above. Never `outline: none` without a replacement.
- Tap targets ≥44px (`--tap-min`). Checkbox and radio rows make the whole label hittable.
- Status is never colour alone: the pill always carries its word.
- All motion respects `prefers-reduced-motion`; the media query is in `tokens/motion.css` and zeroes both duration tokens.
- Errors are announced in text next to the field they belong to, not only as a red border.

---

## Index

| Path | What it holds |
| --- | --- |
| `styles.css` | The single entry point consumers link. `@import` lines only. |
| `tokens/` | `fonts.css` · `colors.css` · `typography.css` · `spacing.css` · `radius.css` · `elevation.css` · `motion.css` · `base.css` |
| `components/` | The reusable primitives, grouped below. |
| `ui_kits/leave/` | The click-through app recreation. See its own README. |
| `guidelines/` | Foundation specimen cards (colour, type, spacing, brand). |
| `assets/` | `logo.svg`, `logo-dark.svg` — the wordmark. No symbol exists. |
| `thumbnail.html` | Homepage tile. |
| `SKILL.md` | Agent-skill wrapper for use outside this project. |

### Components

**`components/forms/`** — Button, Input, Select, DatePicker, Checkbox, Radio, Toggle, FileUpload, FilterChip, SearchBar

**`components/data/`** — BalanceCard, StatusPill, Badge, RequestRow, ApprovalQueueRow, TeamCalendar, Skeleton, Avatar

**`components/feedback/`** — EmptyState, Toast, Modal

**`components/navigation/`** — BottomNav

**`components/icon/`** — Icon

Each component directory carries `<Name>.jsx`, `<Name>.d.ts` (props contract), `<Name>.prompt.md` (what and when, with a usage example), and one `@dsCard` HTML specimen showing its states.

### Intentional additions

Two components are not named in the brief but are required by screens the brief specifies:

- **Avatar** — the team calendar is specified to show "avatars not initials-in-cells", and the approval queue needs a person marker. Supports a photo and falls back to initials.
- **Icon** — a single wrapper so every glyph in the product comes from one stroke family instead of one-off inline SVG.
- **SearchBar** — described under Component craft in the brief ("Search/filter bar") but absent from the delivery list; built as specified.
