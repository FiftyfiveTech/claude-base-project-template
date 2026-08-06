---
name: backend-practices
description: Use when writing or reviewing server-side code — adding or changing an API endpoint, throwing or handling an error, touching auth or data access, writing a query or migration, or adding a background job. Covers layering, contracts, validation, auth, errors, data integrity, logging, and performance.
---

# Backend Practices

Industry-standard server-side engineering, framework- and language-agnostic. Applies to REST, RPC, GraphQL, and anything else with a request boundary.

## Layering

**Transport** (route/controller/handler) → **service** (business logic) → **repository** (data access).

- The transport layer parses, validates, and calls one service function. No business rules.
- The service layer holds the rules and knows nothing about HTTP status codes or request objects.
- The repository layer is the only place that talks to the database.

**Why:** business logic embedded in a route handler can't be reused, can't be tested without a fake request, and gets copy-pasted into the next endpoint that needs it.

## API contracts

- **Define the shape before you code it**: request params/body, success response, and every error case. Shape drift mid-implementation is where consumers break.
- **One envelope across the whole API.** Follow your project's existing success/error format; don't invent a one-off for this endpoint.
- **Empty results are a success**, returning an empty list — not a 404, not an error.
- **One shape per endpoint.** Never return an object sometimes and a list other times depending on internal state.
- **Breaking change → new version.** Don't mutate an existing contract under live consumers.
- Declare required vs optional explicitly, and document each error case you can actually produce.

## Validate at the boundary

Validate and type untrusted input **where it enters the system**, using an **allow-list** of known fields — unknown fields are rejected or stripped, never silently accepted and stored.

Validate once, at the edge. Internal functions then trust their callers instead of re-checking defensively at every level.

**Why:** a block-list is a list of the attacks you thought of. An allow-list is a list of what your system actually accepts. And input that came "from our own frontend" is still input from the network.

## Auth: two separate questions

1. **Authentication** — who is calling?
2. **Authorization** — is this caller allowed to touch *this specific resource*?

Both, on every endpoint. Missing the second — "user A can read user B's record by changing the ID in the URL" — is the single most common real-world security bug in application backends.

Default to deny; grant explicitly. Give each service and credential the least privilege that lets it work.

## Errors

- **Throw specific, typed errors**, not a generic one, so callers can handle by type.
- **Plain-sentence message to the caller**, full detail to the logger. `"No account found with that ID."` — not `"Cannot read property 'id' of undefined"`.
- **Never swallow an error silently.** An empty catch block hides real bugs; at minimum, log it.
- **Only catch what you can handle** (retry, fall back, translate). Catch-and-rethrow with nothing added is noise.
- **A client mistake is not a 500.** Map validation failures, missing resources, and permission denials to their own statuses.
- No secrets, internal paths, SQL, or stack traces in a response body.

## Data integrity

- **One transaction per unit of work**, with explicit boundaries. A multi-step write that can half-succeed will half-succeed in production.
- **Constraints belong in the database** — not-null, unique, foreign keys — not only in application code. Application checks race; database constraints don't.
- **Idempotency on retryable writes.** Accept a client-supplied idempotency key on anything that charges, sends, or creates, so a retry after a timeout doesn't double-apply.
- **Migrations:** forward-only, reversible, and safe to run while the *previous* version of the app is still serving traffic. Add a column before you read it; stop reading a column before you drop it.

## Performance

- **Watch for N+1** — a query inside a loop over query results. It looks fine with 10 rows and falls over at 10,000.
- **Index what you filter, sort, and join on.** Read the query plan; don't guess.
- **Paginate every list endpoint.** No unbounded result sets, ever, including internal ones.
- **Cache only with an explicit invalidation story.** A cache you can't invalidate is a stale-data bug on a timer.
- **Measure with realistic data volumes.** Nothing is slow at 20 rows.

## Configuration and secrets

Config comes from the environment; the same built artifact runs in every environment. Nothing secret is committed, hardcoded, or logged. Fail fast and loudly at startup on missing required config rather than at 3am on the first request that needs it.

## Observability

- **Structured logs** (key-value fields), not prose strings you'll later regret grepping.
- Thread a **correlation/request ID** through the whole request, including into background jobs, so one user's failure can be traced end to end.
- Log the operation, the relevant inputs, and the outcome — enough to debug without the original request in front of you. Never log credentials, tokens, or personal data you don't need.
- A **health endpoint that actually checks dependencies**, not one that returns `200 OK` unconditionally.

## Security pass

- Parameterized/ORM-bound queries only — never a query string-built from input.
- **Rate-limit expensive and sensitive endpoints**: login, search, export, upload, anything that sends mail.
- Escape or sanitize anything rendered as HTML or written into a template.
- Validate uploads by declared type *and* real content *and* size, and store them outside the web root.
- Check responses for fields that shouldn't be there — password hashes, internal flags, other users' data.

## Background jobs

Jobs must be **idempotent and retry-safe** — assume every job runs at least once and sometimes twice. Set a timeout, cap retries with backoff, and route exhausted jobs to a dead-letter queue **that someone is alerted about**. A queue is not a place for failures to go quiet.

## Checklist

- [ ] Request, success, and error shapes written down before coding.
- [ ] Input validated and typed at the boundary, allow-list only.
- [ ] Authentication *and* per-resource authorization on the endpoint.
- [ ] Errors typed, messages plain, details logged, nothing sensitive leaked.
- [ ] Multi-step writes inside one transaction.
- [ ] List endpoint paginated; no query inside a loop.
- [ ] Config from environment; no secret in the diff.
- [ ] Migration is reversible and safe against the previous app version.

## Don't

- Put business logic in a route handler.
- Build a query by string concatenation with any input in it.
- Return a generic 500 for what is clearly a client error.
- Catch an error, rethrow it unchanged, and call that handling.
- Trust input because it came from your own frontend.
- Ship a list endpoint with no pagination.
- Add a cache without deciding how it gets invalidated.

## Pairs with

- `frontend-practices` — the client consuming these contracts.
- `testing` — testing through the real boundary instead of mocking the data layer.
- `code-review` — the backend lane runs this checklist against a diff.
