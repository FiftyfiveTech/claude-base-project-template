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

Currently defined `AppError` subclasses: `NotFoundError` (`NOT_FOUND`, 404),
`ValidationError` (`VALIDATION_ERROR`, 400).

## Endpoints implemented today

### `GET /health`

- Calls `SELECT 1` against Postgres.
- `200 { "status": "ok" }` if the query succeeds, `503 { "status": "unavailable" }` if it throws.
- No auth, no request body, no query parameters.

This is the only endpoint that exists in the codebase as of this writing.

## Endpoints required by the product, not yet designed

`docs/srs.md` (acceptance criteria) and `docs/prd.md` (Must scope) require API-backed behavior
for: switching the acting user, submitting a leave request, listing/approving/rejecting pending
requests, and viewing history filtered by status. None of these have a route, request/response
shape, or status-code contract decided yet. Specific open questions (exact paths, payload shapes,
how the acting user is identified on a request, pagination, whether history/queue reads are one
endpoint or filtered variants) are recorded in `docs/questions.md` under Backend — they are not
guessed at here.
