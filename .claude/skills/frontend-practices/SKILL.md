---
name: frontend-practices
description: Use when building or reviewing any UI — a component, page, layout, form, or client-side data fetch. Covers structure, state, accessibility (WCAG 2.2 AA), performance, design tokens, and client-side security.
---

# Frontend Practices

Industry-standard frontend engineering, framework-agnostic. Applies to plain HTML/CSS and to any component framework.

## Visual fundamentals

1. **Hierarchy before decoration.** Decide what the user sees first, second, third — then use size, weight, and spacing to enforce that order. Contrast creates hierarchy; decoration doesn't.
2. **Spacing on one scale.** Pick a scale (e.g. 4px steps: 4/8/12/16/24/32/48) and use only those values. Consistent rhythm reads as designed; arbitrary margins read as broken even when nothing is technically wrong.
3. **Restrained typography.** One or two families, a small type scale (e.g. 12/14/16/20/24/32), body line-height ~1.5, line length 45–75 characters.
4. **Colors named by role, not hue.** `--color-bg`, `--color-text`, `--color-danger` — never raw hex scattered through markup. Roughly 60% neutral / 30% secondary / 10% accent.
5. **Reuse before inventing.** Check for an existing component, token, or pattern first. A second slightly-different button is a bug, not a feature.

## Design tokens

Centralize color, spacing, type, radius, shadow, and z-index as **tokens** (e.g. `color.text.primary`, `space.4`). Components reference tokens; they never hardcode literals.

**Why:** tokens are the single source of truth that keeps a UI coherent as it grows, and they make re-theming possible without hunting through markup.

## Component structure

- **One responsibility per component.** If you can't name it without "and", split it.
- **Separate presentational from data-fetching.** A component that both queries and renders is hard to test and impossible to reuse.
- **Props are a contract** — explicit and typed where the language allows. Don't pass a bag of unrelated options.
- **Don't drill props more than about two levels.** Deeper than that, use composition or shared context.
- **Colocate** a component with its styles and its tests.

## State

- Keep state as **local as possible**; lift it only when a second component genuinely needs it.
- **Derive, don't duplicate.** Two sources of truth for the same fact will disagree eventually.
- **Server data is a cache**, not application state — it can be stale, absent, or failed, and needs invalidation.
- **The URL owns shareable state** — filters, tabs, pagination, selected item. If a user can't send a teammate the link and see the same screen, the state is in the wrong place.

## Data fetching: all four states, always

Every asynchronous surface ships **loading**, **empty**, **error**, and **success**. Not three of them.

**Why:** the missing states are exactly where a UI feels broken — a blank box instead of a helpful zero-state, a spinner that never resolves, a raw stack trace where a sentence should be.

## Forms

- Every input has a real, associated label — placeholder text is not a label.
- Validate on blur and again on submit; show each error adjacent to its field, in plain language, saying how to fix it.
- Disable the submit control while the request is in flight to prevent double-submit.
- **Client validation is a convenience, never the guarantee.** The server revalidates everything regardless.
- Don't clear the user's input on a failed submit.

## Accessibility — WCAG 2.2 AA, non-negotiable

- [ ] Contrast ≥ **4.5:1** body text, **3:1** large text and UI boundaries/icons.
- [ ] **Visible focus state** on every interactive element — never remove the outline without an equally visible replacement.
- [ ] Fully **keyboard operable**: logical tab order, Enter/Space activation, no keyboard traps, focus managed when opening/closing overlays.
- [ ] **Semantic HTML** — real `<button>`/`<a>`/`<label>`, landmarks, headings in order. A `<div>` with a click handler is not a button.
- [ ] Meaningful images have alt text; decorative ones use `alt=""`.
- [ ] Respect `prefers-reduced-motion`.
- [ ] Never convey meaning by **color alone** — add an icon, text, or shape.
- [ ] Touch/click targets ≥ **24×24px** (44px preferred).

**Why:** these are legal and ethical baselines, not polish. Skipping them locks real users out, and retrofitting costs multiples of building it in.

## Responsive

Mobile-first: style the small screen, then add `min-width` breakpoints. Prefer fluid units and `max-width: 100%` on media over fixed pixel widths. The page body must never scroll horizontally.

## Performance

- Set a **budget** and measure against it: Largest Contentful Paint, Cumulative Layout Shift, Interaction to Next Paint. "Feels fast on my machine" is not a measurement.
- **Code-split by route**; lazy-load anything below the fold.
- Give images explicit dimensions or an aspect ratio — undeclared media is the most common cause of layout shift.
- Serve appropriately sized and compressed images; don't ship a 3000px asset into a 300px slot.
- **Measure before optimizing.** Most perceived slowness is one large asset or one blocking request, not the thing you assumed.

## Client-side security

- **Everything shipped to the browser is public.** No API keys, secrets, or credentials in client code, bundles, or environment values inlined at build time.
- Treat all rendered user content as untrusted — escape by default; use a raw-HTML injection API only with a real sanitizer in front of it.
- **Never trust the client** for authorization or correctness. Hiding a button is UI, not a permission check.
- Store tokens in the mechanism your platform recommends against theft; don't invent your own scheme.

## Every interactive element needs all its states

| State | Must handle |
| ----- | ----------- |
| default / hover / focus / active | distinct, visible feedback |
| disabled | clearly non-interactive, and explain why if it's not obvious |
| loading | show progress; block re-submission |
| empty | a helpful zero-state with a next action, not a blank box |
| error | plain-language message plus how to recover |

## Checklist

- [ ] Colors, spacing, and type come from tokens on a scale.
- [ ] Keyboard-only pass done: every control reachable, visible focus, nothing trapped.
- [ ] Contrast checked on text and on UI boundaries.
- [ ] Loading / empty / error / success all implemented.
- [ ] Works at a 360px-wide viewport with no horizontal scroll.
- [ ] No secrets in client code; server revalidates all input.
- [ ] No new component that duplicates an existing one.

## Don't

- Sprinkle raw hex and pixel values through markup instead of using tokens.
- Remove focus outlines without an equally visible replacement.
- Ship a control missing its disabled / loading / empty / error states.
- Reinvent a component, color, or spacing value that already exists.
- Build fixed-width layouts that break on a phone.
- Convey status with color alone.
- Put a click handler on a generic container instead of using a button.

## Pairs with

- `backend-practices` — the API contract this UI consumes.
- `testing` — asserting user-visible behaviour rather than internal state.
- `code-review` — the frontend lane runs this checklist against a diff.
