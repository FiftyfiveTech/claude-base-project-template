# API contracts

Source: `apps/api/src` (actual code) for everything implemented; `docs/prd.md` / `docs/srs.md`
for the endpoints the product requires but that do not exist in code yet.

## Base path and transport

- The web app never hardcodes an API host or port. `apps/web/src/api/client.ts` is the only
  module that calls `fetch`, and it always calls a relative `/api/...` path.
- Vite's dev-server proxy (`apps/web/vite.config.ts`) strips the `/api` prefix and forwards to
  `API_PROXY_TARGET` (`http://localhost:4000` locally, `http://api:4000` in `docker-compose.yml`).
- All request/response bodies are JSON (`express.json()` is mounted in `apps/api/src/app.ts`).
- CORS is restricted to a single configured origin (`config.corsOrigin`, from `CORS_ORIGIN`).

## Error response envelope

Every error response, from every endpoint, has this shape (`apps/api/src/middleware/errorHandler.ts`):

```json
{ "error": { "code": "STRING_CODE", "message": "Human-readable message." } }
```

- If the thrown error is an `AppError` subclass (`apps/api/src/errors.ts`), the response uses
  that error's own `status` and `code`.
- Any other thrown error is logged server-side (`console.error`) and returns HTTP 500 with
  `{ error: { code: "INTERNAL_ERROR", message: "Something went wrong." } }`. The underlying
  message is never leaked to the client.
- A route handler must never call `res.status().json()` for an error case itself — it calls
  `next(err)` and lets `errorHandler` do it. This keeps the envelope consistent everywhere.

`AppError` subclasses: `NotFoundError` (`NOT_FOUND`, 404), `ValidationError` (`VALIDATION_ERROR`,
400), `UnauthenticatedError` (`AUTH_REQUIRED`, 401), `ForbiddenError` (`FORBIDDEN`, 403),
`ConflictError` (`CONFLICT`, 409).

## Cosmetic identity (no real authentication)

There is no real authentication anywhere in this API — see `docs/design.md` (the reconciled
decision) and `docs/architecture.md` (Authentication). The mechanism:

1. `POST /auth/login` looks a user up **by email only**; any `password` value is accepted and
   never checked against anything. A match returns the user record; no match is a 404.
2. The client stores that user record (see `apps/web/src/api/client.ts`) and sends its `id` back
   on every subsequent request as the `x-acting-user` header (the name `ActingAsSwitcher.tsx`'s
   own code comment had already anticipated).
3. Every route below that needs an identity loads the user from that header via
   `apps/api/src/middleware/actingUser.ts` and attaches it as `req.actingUser`. Missing or
   unknown → 401 `AUTH_REQUIRED`. Manager-only routes additionally check
   `req.actingUser.role === "manager"` via `apps/api/src/middleware/requireManager.ts` → 403
   `FORBIDDEN` otherwise.

The header is trivially forgeable by anything that can reach the API directly — an accepted,
explicitly scoped-out risk (real auth is a PRD Could-cut, `docs/prd.md` §4). What it *does*
enforce is that the legitimate web client genuinely cannot read another employee's data or reach
a manager-only endpoint without the right role recorded in `users.role` (AC-5).

## Endpoints

### `GET /health`

Unchanged — see `apps/api/src/services/health.service.ts`. No auth, no request body.

### `POST /auth/login`

Body: `{ "email": string, "password": string }` (`password` is accepted but ignored). No
`x-acting-user` header required (this is how you get one).

- `200` — the matched user: `{ id, name, email, role }`.
- `400 VALIDATION_ERROR` — `email` missing or blank.
- `404 NOT_FOUND` — no user with that email.

### `GET /leave-types`

No auth required (static reference data). `200` — array of
`{ id, name, defaultDaysPerYear: number | null }`. `defaultDaysPerYear` is `null` for Unpaid (no
quota; see `docs/srs.md` §3).

### `GET /me/balances`

Requires `x-acting-user`. `200` — array of
`{ leaveTypeId, leaveTypeName, defaultDaysPerYear, used, remaining }` for every leave type, for
the acting user. `remaining` is `null` for a no-quota type (Unpaid); otherwise
`defaultDaysPerYear - used`, where `used` is the sum of `day_count` across that employee's
`APPROVED` requests for that type (PENDING requests are never counted — SRS AC-6 only decrements
on approval).

### `POST /leave-requests`

Requires `x-acting-user`. Body: `{ leaveTypeId: number, startDate: "YYYY-MM-DD", endDate:
"YYYY-MM-DD", reason: string }`.

- `201` — the created request (`PENDING`), including the server-computed `dayCount` (inclusive
  calendar days, SRS §4). The client never sends `dayCount`; it is always computed server-side.
- `400 VALIDATION_ERROR` — any of: missing/wrong-typed field, unknown `leaveTypeId`, empty
  `reason` (AC-2), `endDate < startDate` (AC-3), or the balance shortfall (AC-4), whose message is
  always exactly:
  `"Requested {n} day(s) of {typeName}; only {remaining} remaining."`
  Unpaid is never refused this way (`remaining` is `null` for it).

### `GET /leave-requests?scope=mine|team&status=PENDING|APPROVED|REJECTED`

Requires `x-acting-user`. `scope` defaults to `mine` if omitted or anything other than `team`.

- `scope=mine` **always** filters to `employee_id = req.actingUser.id` — this is enforced
  server-side regardless of any other value in the query string; there is no way for a client to
  ask for another employee's `mine` (AC-5).
- `scope=team` requires `role === "manager"` (`403 FORBIDDEN` otherwise) and returns every
  employee's requests.
- `status` is optional and works identically on both scopes (this was an open question —
  `docs/questions.md` — resolved as symmetric rather than manager-only, since it costs nothing and
  removes the ambiguity).
- `200` — array of requests, each `{ id, employeeId, employeeName, leaveTypeId, leaveTypeName,
  startDate, endDate, dayCount, reason, status, managerComment, createdAt, decidedAt }`, newest
  first. No pagination — the dataset is fixed at 4 seeded users and whatever they submit, so a
  full list is always returned (resolves the open "pagination" question).

### `POST /leave-requests/:id/approve`

Requires `x-acting-user` with `role === "manager"` (`403` otherwise).

- `200` — the request, now `APPROVED`, `decidedAt` set.
- `404 NOT_FOUND` — no request with that id.
- `409 CONFLICT` — the request isn't `PENDING` (already approved or rejected — AC-8).
- `400 VALIDATION_ERROR` — approving would exceed the employee's remaining balance for a quota'd
  type, using the same fixed shortfall message as submission (AC-4). This is a **second** balance
  check, distinct from the one at submission: two independently-fine PENDING requests for the same
  type can each pass the submission-time check (which only counts what's already `APPROVED`) and
  later both be sent for approval — without re-checking here, the second approval would silently
  push the balance negative. The whole decision (row lock, this check, and the status update) runs
  in one transaction: `SELECT ... FOR UPDATE` on the target row closes the AC-8 race, and a failed
  balance check rolls the transaction back, leaving the request `PENDING`.

### `POST /leave-requests/:id/reject`

Requires `x-acting-user` with `role === "manager"`. Body: `{ comment?: string }` — optional at the
wire level per SRS AC-7's literal wording ("shall record the manager's comment **when one is
given**"); the frontend's confirm dialog makes it feel required by disabling its own submit button
until typed, but that's a client-side UX choice, not an API requirement (`docs/design.md`).

- `200` — the request, now `REJECTED`, `managerComment` set if given, balance unaffected.
- `404` / `409` — same as approve.

## Not implemented (deliberately, this pass)

Cancel-pending and half-day requests are both PRD "Should" items, gated until the Must slice is
tested/documented/reviewed (`docs/prd.md` §4.2) — no endpoint exists for either, and the frontend
doesn't render controls for them at all (`docs/design.md`).
