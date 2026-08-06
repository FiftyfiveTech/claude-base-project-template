---
name: testing
description: Use when writing, updating, or reviewing any test — unit, integration, or end-to-end — and when fixing a bug (reproduce it with a failing test first). Covers what to test, structure, naming, mocking, flake prevention, and coverage stance.
---

# Testing

How to write tests that catch bugs instead of padding a coverage number. Framework- and language-agnostic.

## Layer your verification

**Lint → unit → integration → end-to-end.** Require all four, weighted: most tests unit, fewest end-to-end.

**Why:** any single layer under-specifies "done." Lint says nothing about logic, unit tests miss integration boundaries, and end-to-end is too slow and too coarse to catch internal correctness early.

## Write the failing test first — and commit it

Confirm it fails for the right reason, commit it, then implement without touching the test until it's green.

**Why:** committing the test first gives you a diff that exposes the failure mode where the test gets quietly edited to match the code instead of the code being fixed. It also makes the test an executable definition of done rather than a description of one.

## The anti-pattern to watch for

Tests written **after** the implementation, mirroring its assumptions.

**Why:** such tests confirm the code does what it already does. They cannot catch the bug that matters, and they pass just as happily when the logic is wrong. If a test was written by reading the implementation, it's documentation, not verification.

## What to test

1. **Happy path** — normal input, expected output.
2. **Edge cases** — empty, null/undefined, zero, boundary values (min/max, off-by-one), duplicate calls, very large input.
3. **Error paths** — assert the *specific* error, not merely that something threw.
4. **One behaviour per test.** If the test name needs "and", split it.

## Structure: Arrange / Act / Assert

```
// Arrange — set up input and dependencies
// Act — call the thing under test, once
// Assert — check the result
```

Three visible beats. A test with assertions interleaved through five actions can't tell you which step broke.

## Naming

`should <expected behaviour> when <condition>` — e.g. `should return 404 when user not found`.

**Why:** the failure output should tell you what's broken without opening the test file.

## Mocking

- **Mock external boundaries only** — database, network, filesystem, third-party APIs, clock. Never mock the code under test.
- **Prefer a cheap real implementation** (an in-memory store, a temp directory) over a mock. Mocks drift out of sync with real behaviour and then pass while production fails.
- If you must mock, **mock the smallest thing** — one method, not a whole module.
- A test that mocks everything it touches asserts only that your mocks were configured as written.

## Determinism — the flake rules

- **No sleeps.** Wait on a condition, not on a duration.
- **Inject the clock**; never assert against the real current time.
- **Seed randomness** so a failure can be reproduced.
- **No shared mutable state**, and no test that depends on another test running first. Tests must pass in any order and in parallel.
- **Each test creates and cleans up its own data.**

**Why:** a flaky test is worse than no test — teams learn to re-run it, and the one time it was a real failure gets re-run away too.

## The mutation check

Revert the fix or the feature. Does the test fail?

If it passes either way, it tests nothing — regardless of the coverage it reports.

## Reproduce-then-fix, every bug

Write a failing test that reproduces the bug **before** touching the fix.

**Why:** it forces root-cause diagnosis instead of a patch that makes the symptom disappear, and it leaves behind a permanent regression guard for free.

## Coverage

Don't chase 100%. Spend effort on **auth, payments, and business logic**; skip the trivial glue. Coverage gains flatten hard once the risky paths are covered.

(~80% is a common convention, not a rule. A number is a smell detector, not a goal — 100% coverage of assertion-free tests is worth nothing.)

## Layer-specific notes

**Frontend:** assert user-visible behaviour through accessible queries (role, label, visible text), never internal state or CSS class names. A test that breaks when you rename a class is testing the wrong thing.

**Backend:** test through the real boundary where it's affordable — a real database in a container, or a transaction rolled back after each test — rather than mocking the data layer. Most data-layer bugs are exactly the ones a mocked repository hides.

## Working with an AI agent

Give concrete cases, not a vague ask:

> `validateEmail`: `user@example.com` → true, `invalid` → false, `user@.com` → false. Write the tests first, confirm they fail, then implement. Show me the test output.

**Why:** concrete examples double as the spec. "Add tests" gets generic happy-path coverage that doesn't stress the real risk. And ask for the actual run output — not a claim that it passed.

## Checklist

- [ ] Test written before the implementation, and confirmed failing first.
- [ ] Happy path, edge cases, and error paths all covered.
- [ ] One behaviour per test; name reads as a sentence.
- [ ] Only external boundaries mocked.
- [ ] No sleeps, no real clock, no shared state, passes in any order.
- [ ] Mutation check: fails if the change is reverted.
- [ ] Whole file/suite run, not just the new test.

## Don't

- Test private internals — test the public behaviour.
- Assert on log output as a proxy for behaviour.
- Write one giant test that asserts twelve unrelated things.
- Add assertion-free or `assert(true)`-shaped tests to lift a coverage number.
- Loosen an assertion to make a red test pass.
- Leave a skipped test in the suite with no issue tracking it.

## Pairs with

- `feature-development` — the failing test *is* your definition of done.
- `code-review` — judging whether the tests in a diff are real or decorative.
- `backend-practices` / `frontend-practices` — what's worth testing in each layer.
