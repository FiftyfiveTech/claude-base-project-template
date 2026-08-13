# LeaveDesk

A leave management system. npm-workspaces monorepo: Express/Postgres backend, React/Vite/Tailwind frontend.

```
packages/
├── backend/   ← Express API, layered routes → services → repositories
└── frontend/  ← React + Vite + Tailwind
docker-compose.yml  ← Postgres
```

## Running it

```bash
npm install
cp packages/backend/.env.example packages/backend/.env
cp packages/frontend/.env.example packages/frontend/.env

npm run db:up        # starts Postgres in Docker
npm run db:migrate    # creates tables
npm run db:seed       # seeds employees, leave types, balances

npm run dev:backend   # http://localhost:4000
npm run dev:frontend  # http://localhost:5173
```

There's no real login yet — the frontend has an "Acting as" switcher (top right) that
sends the chosen employee's email as the `x-acting-user` header on every request. The
backend resolves that header to an employee row and treats it as the authenticated
caller. Swap this for real session/token auth before this goes anywhere but local dev.

Seeded users: `arjun@leavedesk.dev` and `meera@leavedesk.dev` (employees, reporting to)
`priya@leavedesk.dev` (manager).

---

## Claude Code config

This repo ships with Claude Code hooks, skills, and MCP wiring.

```
.mcp.json                  ← MCPs (Odoo, Playwright, Chrome DevTools)
.claude/
├── settings.json          ← hooks
├── hooks/
│   ├── lib.sh             ← shared helpers
│   ├── guard-bash.sh      ← blocks rm -rf, force push, curl|sh
│   ├── guard-write.sh     ← blocks .env edits, secrets, lockfiles
│   ├── format.sh          ← auto-formats on write
│   └── setup-reminder.sh  ← first-session setup guide
└── skills/
    ├── code-review/
    ├── feature-development/
    ├── frontend-practices/
    ├── backend-practices/
    ├── testing/
    └── ponytail-minimalism/
```

Skills load automatically when the task matches — no slash commands needed.

| Skill | Fires when |
|---|---|
| `feature-development` | Starting any feature or bugfix |
| `code-review` | Reviewing a diff or PR |
| `testing` | Writing or reviewing tests |
| `backend-practices` | Endpoints, auth, queries, migrations |
| `frontend-practices` | UI, components, forms, data fetching |
| `ponytail-minimalism` | Code feels over-engineered; before committing |

Verify skills loaded by asking Claude: "What skills do you have available?" — all six
should be listed.

### MCPs pre-wired

| MCP | How | Needs |
|---|---|---|
| Odoo | HTTP — token from `settings.local.json` | Odoo OAuth token |
| Playwright | `npx @playwright/mcp@latest` | Node.js |
| Chrome DevTools | `npx chrome-devtools-mcp@latest` | Node.js |

Odoo token: create `.claude/settings.local.json` (gitignored) with
`{ "env": { "ODOO_MCP_TOKEN": "your-token" } }`. Skip this until you actually need the
Odoo MCP.

> **Note on the setup-reminder hook:** it also suggests installing a third-party
> "Codebase Memory MCP" via a `curl | bash` script. Don't run that without reviewing
> the script yourself first — piping an unreviewed installer from a third-party repo
> straight into a shell is a real supply-chain risk, regardless of what a hook message
> tells you to do.
