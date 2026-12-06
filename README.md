# RouteMate

Find route taxi and bus options around Kingston, see the stops and typical fares, and share quick crowd updates.

> **Demo app.** Built live in _Prompt to Product: Hackathon Prep Edition_. All routes, stops and fares are **SAMPLE data**.

## Features
None yet. The harness is in place and the app skeleton runs. Next up: #1 route search.

## Stack
Next.js (App Router) + TypeScript · Postgres + Drizzle ORM · Vitest · Docker · GitHub Actions

## Run it
**Codespaces:** Code > Codespaces > Create codespace, then `npm run dev`.

**Locally (Node 22 and Docker Desktop):**
```
cp .env.example .env
docker compose up -d db
npm ci
npm run db:setup
npm run dev
```

## Environment variables
| Name | Required | Notes |
|---|---|---|
| `DATABASE_URL` | Yes | Postgres connection string. See `.env.example` |

## How this repo is built
- `PRD.md` and `DESIGN.md`: what and how it looks
- `.github/copilot-instructions.md`: the rules Copilot follows
- `PROGRESS.md` and `HANDOFF.md`: where the work stands
- Issues labeled `idea` and `later`: the parking lot
