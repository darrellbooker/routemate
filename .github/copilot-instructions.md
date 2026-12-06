# RouteMate: Copilot instructions

RouteMate helps Kingston commuters find route taxi and bus options between two places, see stops and typical fares, and post quick crowd updates. All routes and fares are SAMPLE data.

## Read first
- `PRD.md` for what we are building and why. Do not add features that are not in it. New ideas go in a GitHub issue labeled `idea` or `later`.
- `DESIGN.md` for colors, type, spacing and components. Match it.
- `PROGRESS.md` and `HANDOFF.md` for where the work stands.

## Stack
- Next.js (App Router) + TypeScript, server components by default.
- Postgres everywhere (local, Codespaces, cloud) through Drizzle ORM. Schema lives in `src/db/schema.ts`.
- Plain CSS with the tokens in `src/app/globals.css`. No new UI libraries without asking.
- Vitest for unit tests. Keep business logic in `src/lib/` as pure functions so it is easy to test.
- Auth (planned): Clerk, standards-based so it can move to Entra ID or Okta later. Not wired yet.

## Rules
- One issue per branch. Reference the issue number in every commit message, for example `feat: route search (#1)`.
- Keep changes scoped to the issue you were given. Show a plan before editing more than three files.
- Never hardcode secrets or connection strings. Read them from environment variables and document new ones in `.env.example`.
- Every schema change goes through a migration: edit `src/db/schema.ts`, then run `npm run db:generate`. Never edit tables by hand.
- Validate every user input on the server.
- Seed data is SAMPLE data and the UI must say so.
- Write at least one test for every feature we demo. Run `npm test` and `npm run typecheck` before you say you are done.
- Accessibility: semantic HTML, labels on every input, visible focus, tap targets at least 48px.

## After every task
1. Update `PROGRESS.md`: move the item to Done, In progress or Blocked.
2. Update `README.md` if features, setup steps, scripts or environment variables changed.
3. If the session is ending or switching machines, update `HANDOFF.md` with current state, the next three steps and anything broken.
