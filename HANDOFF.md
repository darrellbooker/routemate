# Handoff

_Read this first when you pick up the work on a new machine or in a new session._

## Current state
- #1 route search works: pick From and To on the home page and see matching routes, most direct first.
- Search logic lives in `src/lib/search.ts` with tests in `src/lib/search.test.ts`. `npm test` passes.
- Result cards are not clickable yet; that comes with #2.

## Next three steps
1. Build #2 route detail: ordered stops with the rider's trip highlighted. Make result cards link to it.
2. Build #3 crowd reports on the detail page, and show the latest status on result cards.
3. Add the #4 sample data banner to the layout.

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
