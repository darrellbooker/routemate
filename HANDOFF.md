# Handoff

_Read this first when you pick up the work on a new machine or in a new session._

## Current state
- MVP is complete: search (#1), route detail (#2), crowd reports (#3), sample banner (#4).
- `npm test`, `npm run typecheck` and `npm run build` all pass.
- Recent trips (#6) is done: last three searches saved in localStorage, shown under the search card.

## Next three steps
1. Write the fare helper tests for #5 (`src/lib/fares.ts`).
2. Rehearse the 3-minute demo: search Liguanea to Papine, open Half Way Tree to Papine, post a Delayed report.
3. On the home screen, show a recent trip and tap it to repeat the search.

## Gotchas
- Run `npm run db:setup` after pulling if the database is empty or the schema changed.
- The seed script wipes and rebuilds all data. Do not run it against anything real.
- `.env` is not in git. Copy `.env.example` on a new machine.

## How to resume
```
git pull
npm ci
npm run db:setup
npm run dev
```
Then tell Copilot: "Read HANDOFF.md and PROGRESS.md. Continue with next step 1."
