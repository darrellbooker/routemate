# Handoff

_Read this first when you pick up the work on a new machine or in a new session._

## Current state
- Harness and app skeleton are in place. The home page is a placeholder.
- Database schema and SAMPLE seed data are ready (`npm run db:setup`).

## Next three steps
1. Build #1 route search and results.
2. Build #2 route detail.
3. Build #3 crowd reports.

## Gotchas
- `.env` is not in git. Copy `.env.example` on a new machine.
- The seed script wipes and rebuilds all data.

## How to resume
```
git pull
npm ci
npm run db:setup
npm run dev
```
Then tell Copilot: "Read HANDOFF.md and PROGRESS.md. Continue with next step 1."
