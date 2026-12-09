# RouteMate

Find route taxi and bus options around Kingston, see the stops and typical fares, and share quick crowd updates.

> **Demo app.** Built live in _Prompt to Product: Hackathon Prep Edition_. All routes, stops and fares are **SAMPLE data**, not official information.

## Features
- Search routes between two places, most direct first (#1)
- Route detail with ordered stops and your trip highlighted (#2)
- Crowd status reports: Running, Delayed, Full (#3)
- Sample data banner on every page (#4)
- Recent trips: your last three searches on the home screen, saved on this device only (#6)

## Stack
Next.js (App Router) + TypeScript · Postgres + Drizzle ORM · Vitest · Docker · GitHub Actions

Postgres runs the same way everywhere. Only `DATABASE_URL` changes:

| Where | Database |
|---|---|
| Codespaces | Postgres in the dev container (automatic) |
| Your laptop | `docker compose up -d db` |
| Hackathon cloud | Supabase or Neon free tier |
| Enterprise | Azure Database for PostgreSQL |

## Run it

**Codespaces (easiest):** Code > Codespaces > Create codespace. The dev container installs everything, migrates and seeds. Then `npm run dev`.

**Locally (needs Node 22 and Docker Desktop):**
```
cp .env.example .env
docker compose up -d db
npm ci
npm run db:setup
npm run dev
```
Open http://localhost:3000

## Scripts
| Script | What it does |
|---|---|
| `npm run dev` | Start the app in development |
| `npm test` | Run unit tests |
| `npm run typecheck` | Type-check the project |
| `npm run db:generate` | Create a migration after editing `src/db/schema.ts` |
| `npm run db:migrate` | Apply migrations |
| `npm run db:seed` | Wipe and reload the SAMPLE data |
| `npm run db:setup` | Migrate and seed |

## Environment variables
| Name | Required | Notes |
|---|---|---|
| `DATABASE_URL` | Yes | Postgres connection string. See `.env.example` |

## How this repo is built
- `PRD.md`: what we are building and why
- `DESIGN.md`: the design system (exported from Google Stitch)
- `.github/copilot-instructions.md`: the rules Copilot follows
- `PROGRESS.md` and `HANDOFF.md`: where the work stands, so anyone (or any AI) can pick it up
- Issues labeled `idea` and `later`: the parking lot
