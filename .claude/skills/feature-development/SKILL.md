---
name: feature-development
description: Use when starting any feature or bugfix — how to scope it, plan it, implement it, and prove it works. Read before writing code for a new task, and when a task is drifting or you've corrected the same mistake twice.
---

# Feature Development

How to build one feature or fix one bug well, working with an AI agent. Stack-independent — the discipline is the same whether you're in a web app, a service, or a CLI.

## The loop: Explore → Plan → Implement → Verify → Commit

Never go straight to code. Have the agent read the relevant code and state a plan first; approve the plan, then implement.

**Why:** jumping to code produces a plausible-looking solution to the wrong problem. A wrong plan costs a paragraph to fix; a wrong implementation costs a day. Skip planning only when the change is genuinely a one-sentence diff.

## Define done before you start

Write the pass/fail signal *first*, as something a machine can run. Fill this in before the first line of code:

```
Goal:        <one sentence — the behaviour a user gets>
Done when:   <the exact command + expected output, or the test that must go green>
Touching:    <files/modules expected to change>
Out of scope: <what this task explicitly does NOT do>
```

**Why:** without an executable definition of done, an agent stops when work *looks* done, and every gap waits for a human to find it later. "Add validation" has no failure condition. "`createUser` rejects a blank email with a 400, and `npm test auth` passes" does.

## Point at existing code, don't describe abstractly

"Follow the pattern in `OrderService.create`" beats "add order creation logic." "Match the error shape in `handlers/users`" beats "handle errors properly."

**Why:** a concrete reference makes the agent match your codebase's real conventions instead of inventing a second, slightly different way to do something you already do.

## Delegate exploration, and scope it narrowly

Push investigation into a subagent so its reading cost stays out of your main conversation — only the summary comes back. But scope the ask: *"find every call site of `chargeCard` under `src/billing`"*, not *"investigate the payments system."*

**Why:** an unscoped investigation expands until it fills its own context and hands back a bloated, low-signal summary. Narrow questions get usable answers.

## Trust evidence, not assertions

Ask for the actual output: the test run, the command and its exit code, the response body, the screenshot. "Done, tests pass" is not evidence.

**Why:** it's the only way to check work you didn't watch happen, and reading real output is faster than re-deriving whether a claim is true.

## Course-correct twice, then start clean

Escalate in this order, cheapest first:

1. **Interrupt** mid-action and redirect — context is preserved.
2. **Ask for a revert** of the last change.
3. **Start a fresh session**, re-prompting with the lesson baked into the new instructions.

**Why:** a session that has failed the same correction twice is mostly a record of failed approaches, and the agent keeps re-reading that record. A short, well-aimed fresh prompt beats a long polluted one — but reach for the light tools first.

## Take risks cheaply with checkpoints

Let the agent attempt something uncertain and roll back if it's wrong, rather than over-planning every step. Claude Code snapshots on each prompt (`/rewind` to restore conversation, code, or both).

**Caveat:** snapshots only track the agent's own edits — not your manual edits and not changes made by shell commands. Commit to git at every working state anyway.

## Escalate thinking only when stuck

Default to normal effort. If the output is shallow or the agent is looping, retry with a higher effort setting; reserve maximum effort for genuine architecture decisions.

**Why:** most feature work doesn't benefit from extra deliberation — it just costs time.

## Interview-then-spec for anything non-trivial

For a feature bigger than a single file: have the agent ask *you* clarifying questions first, then write a self-contained spec (files touched, interfaces, out of scope, how to verify) — then implement from that spec in a **fresh session**.

**Why:** exploring tradeoffs and implementing are two different jobs with two different context needs. Separating them keeps both sharp, and the spec is a durable artifact you can review before any code exists.

## Keep the project briefing short

Your `CLAUDE.md` is read every session. Every line must pass: *"would removing this cause a mistake?"* If it wouldn't, delete it.

**Why:** long briefings bury signal in noise, and rules get silently deprioritized as the file grows. A correction you've had to give three times doesn't belong in more briefing text — it belongs in a hook, which the harness enforces rather than the model choosing to comply.

## Checklist

- [ ] Definition of done written as a runnable command or test, before starting.
- [ ] Out-of-scope stated explicitly.
- [ ] An existing pattern named for the agent to follow.
- [ ] Verified with real output, not a claim.
- [ ] Diff reviewed with fresh eyes before commit (see `code-review`).
- [ ] Committed at each working state.

## Don't

- Run a **kitchen-sink session** — asking an unrelated question mid-task pollutes the context for the rest of the work. Finish, then switch.
- Accept "done" without the output that proves it.
- Keep correcting the same misunderstanding in the same session past the second attempt.
- Let a task grow mid-flight. New requirement, new task, new definition of done.
- Treat checkpoints as a backup strategy. They aren't git.

## Pairs with

- `testing` — writing the failing test that becomes your definition of done.
- `code-review` — the fresh-eyes pass before you commit.
- `frontend-practices` / `backend-practices` — the standards to build against.
- `ponytail-minimalism` — keeping the implementation to the smallest thing that solves it.
