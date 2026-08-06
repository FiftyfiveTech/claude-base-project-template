---
name: ponytail-minimalism
description: Use when a change feels over-engineered, before committing a diff, or when starting a new project — minimalism principles that need no tooling, plus the ponytail plugin's install steps and which command to run when.
---

# Ponytail Minimalism

Keeping code to the least that solves the problem. Part 1 needs no tooling and applies to any stack. Part 2 covers the optional `ponytail` plugin that automates the same review.

---

## Part 1 — Principles (no install needed)

### YAGNI — build for the requirement in front of you

Don't add a parameter, a branch, or a layer for a case nobody has asked for. Speculative flexibility is a guess about the future that you pay for every time you touch the code.

### Rule of three before extracting an abstraction

Wait until you have **three** real usages before factoring out a shared helper or base class. Two similar things are often coincidence.

**Why:** an abstraction built from two examples encodes the wrong shape, and the third case then gets bent to fit it — a worse outcome than the duplication you were avoiding. Duplication is cheap to fix; a wrong abstraction is load-bearing.

### Reuse before rebuild

Search the codebase before writing a new utility, component, or helper. Most "new" functions are a second copy of something that already exists forty lines away.

### Delete, don't comment out

Version control remembers. Commented-out code is dead weight that every future reader has to evaluate and every search has to wade through.

### One concept per module

If a file needs "and" to describe it, split it. If a function needs "and", the same.

### A config option is a permanent cost

Every flag doubles the states you must test and support. Pick a good default instead; add the option when someone actually needs the other value.

### Prefer the boring solution

A plain function beats a class hierarchy. A local array beats a new dependency. Reach for the pattern when the problem actually demands it, not in anticipation.

### Fewer moving parts than the plan called for

When implementation is done, ask what could be removed and still pass the tests. That answer is usually not nothing.

### The hard limit: less code never means unsafe code

Minimalism **never** removes:

- input validation
- authentication or authorization checks
- error handling
- security controls (escaping, parameterization, rate limits)

**Why:** these are precisely what a naive reduction pass reads as "extra code," and precisely the code that keeps the system correct and safe. If a minimalism suggestion touches one of these, the suggestion is wrong.

### Judgement, not obedience

Evaluate every minimalism finding against your actual project. A tool can flag something that is load-bearing in your context — an "unnecessary" layer might be the seam your tests depend on. Judgement stays with you.

---

## Part 2 — The ponytail plugin (optional)

`ponytail` is a **third-party Claude Code plugin**, not bundled behavior. It pushes the agent to write the least code that solves the problem, and adds review commands for bloat. Everything below is run **manually** — nothing fires automatically.

### Install (once per machine)

```
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```

Verify with `/ponytail-help`.

### Which command, when

| Command | When to run it |
| ------- | -------------- |
| `/ponytail lite` | At the start of a project. Dial up to `full` or `ultra` for greenfield scaffolding where bloat creeps in fastest; `off` to disable. |
| `/ponytail-review` | On your current diff, **before you commit or open a PR** — flags over-engineering and unnecessary abstraction. |
| `/ponytail-audit` | On the whole repo, when it feels heavy or hasn't been checked in a while. |
| `/ponytail-debt` | To log a shortcut you're taking on purpose, so it's tracked instead of forgotten. |
| `/ponytail-gain` | For before/after code-reduction metrics — useful when you need to show impact. |

**Why turn it on early:** bloat is far cheaper to prevent than to remove. Once an unnecessary abstraction merges, every future change has to work around it.

**Why audit periodically:** incremental additions each look reasonable and accumulate into structural weight that per-diff review can't see.

### Vet before you install

Read a third-party plugin's or skill's source before running `/plugin install`. A meaningful share of catalogued third-party skills have shipped with security flaws — an installed skill is instructions your agent will follow.

---

## Checklist

- [ ] Nothing in this diff exists for a requirement nobody has stated.
- [ ] Any new abstraction has three real usages, not two.
- [ ] Searched for an existing helper/component before adding one.
- [ ] No commented-out code, no dead branches, no unused exports.
- [ ] No new config flag that a sensible default would have covered.
- [ ] Validation, auth checks, error handling, and security controls all intact.

## Don't

- Let "less code" become unsafe code — see the hard limit above.
- Act on audit findings blindly. Evaluate each against your project.
- Extract a shared abstraction from two examples.
- Add a dependency for something a dozen lines would do.
- Keep code "just in case." That's what history is for.

## Pairs with

- `code-review` — run alongside the minimalism pass; this one catches bloat, that one catches correctness and edge cases.
- `feature-development` — the smallest thing that satisfies your written definition of done is the right thing to build.
