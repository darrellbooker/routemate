# Handoff

_Read this first when you pick up the work on a new machine or in a new session._

## Current state
- MVP is complete: search (#1), route detail (#2), crowd reports (#3), sample banner (#4).
- `npm test`, `npm run typecheck` and `npm run build` all pass.
- Copilot cloud agent is working on #6 (recent routes) in its own pull request.

## Next three steps
1. Review the cloud agent's pull request for #6 and test it in the browser.
2. Write the fare helper tests for #5 (`src/lib/fares.ts`).
3. Rehearse the 3-minute demo: search Liguanea to Papine, open Half Way Tree to Papine, post a Delayed report.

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
