# LeaveDesk

A leave-management app. npm-workspaces monorepo: `apps/api` (Express + TypeScript) and `apps/web` (React + Vite + Tailwind), with Postgres.

## How to run it

```bash
docker compose up
```
That's the only command needed from a clean clone — brings up Postgres, the API (http://localhost:4000, migrations applied automatically), and the web app (http://localhost:5173).

For local dev without Docker for the apps themselves, and for the full repo layout and conventions, see [CLAUDE.md](./CLAUDE.md).

## How to test it

```bash
npm run test        # Vitest, both apps — apps/api's integration test needs a reachable
                     # TEST_DATABASE_URL (see apps/api/.env.example)
npm run test:e2e     # the one Playwright golden-path spec, against a running dev server
```

---

This repo also ships with Claude Code hooks, skills, and MCP wiring under `.claude/` and `.mcp.json`. Ask Claude "what skills do you have available?" to see what's loaded. One thing to know regardless of that: the setup-reminder hook suggests installing a third-party "Codebase Memory MCP" via `curl | bash` — don't run that without reading the script yourself first.
