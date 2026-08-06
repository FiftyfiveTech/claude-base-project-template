---
name: code-review
description: Use when reviewing a diff or PR before merge — your own or a teammate's, frontend or backend. Covers review order, per-layer checks, and how to report findings.
---

# Code Review

Review in this order. Correctness first, style last — a review that opens with naming nitpicks has already lost the author's attention.

## Review order (both layers)

1. **Correctness.** Does it do what it claims? Walk the actual logic with a concrete input. Don't skim variable names and assume.
2. **Edge cases.** Empty input, null/undefined, zero, very large input, duplicate or concurrent calls. Which of these is unhandled?
3. **Security.** Any untrusted input reaching a query, a shell command, a file path, or rendered output without being parameterized or escaped?
4. **Scope.** Does the diff touch only what the task asked for? Flag unrelated changes — they hide real ones.
5. **Tests.** Is the new behaviour tested? Would the test actually fail without this change?
6. **Simplification.** Duplicated logic that could reuse something existing? Abstraction added for a "future" case that doesn't exist yet?
7. **Style and naming** — only after 1–6.

**Why this order:** the cost of a missed bug is orders of magnitude above the cost of an imperfect name, and reviewer attention is finite. Spend it top-down.

## Every finding cites `file:line`

No citation, no finding. A claim inferred from a function's name — "this probably doesn't handle X" — is a guess, and sending the author to chase a non-issue is how a review loses credibility. Open the file, confirm the behaviour, cite the line.

## Frontend lane

| Check | Looking for |
| ----- | ----------- |
| Accessibility | Semantic elements over click-handlers on generic containers; visible focus state; keyboard-operable; labels on inputs; contrast met |
| States | Does every async/interactive surface handle loading, empty, error — not just the success path? |
| Double-submit | Is the submit control disabled while a request is in flight? |
| Tokens | Colors/spacing/type referencing shared tokens, or raw literals sprinkled inline? |
| Secrets | Any key, token, or credential in client code — anything shipped to the browser is public |
| Trust boundary | Client-side validation treated as *the* validation, with no server check behind it |
| Render cost | Work repeated on every render; unstable list keys; a heavy dependency pulled in for one helper |

## Backend lane

| Check | Looking for |
| ----- | ----------- |
| Authorization | Not just *is the caller logged in* but *may this caller touch this specific record* — the more commonly missed of the two |
| Input validation | Validated and typed at the boundary where it enters, with an allow-list of fields |
| Query construction | Parameterized/ORM-bound, never string-built from input |
| N+1 | A query inside a loop over results |
| Transactions | One unit of work per transaction, with explicit boundaries — no partial writes on failure |
| Idempotency | A retryable write that would double-apply if the client retries |
| Response shape | Consistent envelope; no internal-only or other users' fields leaked |
| Errors | Specific type, plain-language message out, full detail to the log, no stack trace in the response |
| Migrations | Reversible, and safe to run while the previous version is still serving traffic |
| Unbounded results | A list endpoint with no pagination |

## Output format

One line per finding: `severity — file:line — problem — suggested fix`.

- Severities: 🔴 **Important** (correctness, security, data loss) · 🟡 **Nit** (style, preference) · 🟣 **Pre-existing** (already broken before this diff).
- Cap nits at **5** and tally the rest ("+8 similar naming nits"). Without a cap, reviews balloon into style noise and teams tune the review out entirely.
- Skip generated, vendored, and lockfile paths.
- Scale effort to risk: a copy change gets a skim; an auth or payment path gets the full ladder.
- Findings are **signal, not a merge gate.** A reviewer asked to find problems will always find something — false positives are what destroy trust in review.
- No praise padding, no "looks good overall" filler. Findings, or "no issues found."

## Review with fresh eyes

Have the reviewer see only the diff and the acceptance criteria — never the reasoning that produced the change. Self-review inherits the same blind spots that created the bug. When using an AI reviewer, run it on the diff in a separate session or via `/code-review` before you push; keep architecture and intent judgement with a human.

## Checklist

- [ ] Walked the main logic path with a concrete input.
- [ ] Edge cases named and checked (empty, null, zero, boundary, duplicate).
- [ ] Untrusted input traced to every place it lands.
- [ ] Diff contains nothing the task didn't ask for.
- [ ] New behaviour has a test that would fail without the change.
- [ ] Every finding has a `file:line`.

## Don't

- Rubber-stamp because the diff is small — small diffs ship outages too.
- Review the PR description instead of the code.
- Block on a style preference that isn't in the project's stated conventions.
- Report a suspicion as a defect. Verify it or drop it.
- Demand an abstraction the current requirements don't need.

## Pairs with

- `testing` — judging whether the tests in a diff are real or decorative.
- `backend-practices` / `frontend-practices` — the standards the lanes above are checking against.
- `ponytail-minimalism` — the over-engineering pass, run alongside this correctness pass.
