# RouteMate

Find route taxi and bus options around Kingston, see the stops and typical fares, and share quick crowd updates.

> **Demo app.** Built live in _Prompt to Product: Hackathon Prep Edition_. All routes, stops and fares are **SAMPLE data**.

## Features
- Search routes between two places, most direct first (#1)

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

## Scripts
| Script | What it does |
|---|---|
| `npm run dev` | Start the app in development |
| `npm test` | Run unit tests |
| `npm run typecheck` | Type-check the project |
| `npm run db:generate` | Create a migration after editing `src/db/schema.ts` |
| `npm run db:setup` | Migrate and seed SAMPLE data |

## Environment variables
| Name | Required | Notes |
|---|---|---|
| `DATABASE_URL` | Yes | Postgres connection string. See `.env.example` |
