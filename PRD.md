# RouteMate: Product Requirements (Hackathon MVP)

**Hackathon length:** 24 hours · **Team:** 3 · **Status:** MVP complete, Should items open
**Data note:** all routes, stops and fares are SAMPLE data for demonstration.

## 1. Problem
Getting around Kingston by route taxi or bus runs on word of mouth. Riders new to a route, students in their first semester and visitors do not know which taxi or bus makes their trip, roughly what it costs, or whether it is running right now. They ask strangers, wait at the wrong stop, or overpay.

## 2. Users
**Shanice, 19, first-year student at UWI Mona.** Lives in Portmore, has class at 8am. Needs to know which route gets her to campus and whether the bus is full before she leaves.

**Mr. Campbell, 52, small business owner.** Travels between Spanish Town and Downtown several times a week. Knows his main route, wants a quick read on delays so he can plan around traffic.

## 3. MVP features
| Priority | Feature | Issue |
|---|---|---|
| Must | Search routes between two places, most direct first | #1 |
| Must | Route detail: ordered stops, fare range, trip highlighted | #2 |
| Must | Crowd status reports: Running, Delayed, Full, with an optional note | #3 |
| Must | Clear sample data banner on every page | #4 |
| Should | Unit tests for the fare range helper | #5 |
| Should | Recent routes on the home screen | #6 |
| Later | See issue #7 (parking lot) | #7 |

## 4. User stories and acceptance criteria
**#1 Route search.** As a rider, I want to pick From and To and see every route that makes the trip, so that I know my options.
- [ ] From and To are chosen from a list of known places
- [ ] Results show route name, mode (route taxi or bus), fare range, number of stops
- [ ] Results are sorted by fewest stops; trips in either direction match
- [ ] An empty state explains what to try when nothing matches

**#2 Route detail.** As a rider, I want to see every stop in order with my trip highlighted, so that I know where to get on and off.
- [ ] Stops are listed in order with my From and To highlighted
- [ ] Fare range and mode are visible at the top

**#3 Crowd reports.** As a rider, I want to report and see whether a route is running, delayed or full, so that everyone plans better.
- [ ] One tap to choose Running, Delayed or Full; note is optional, max 140 characters
- [ ] The latest five reports show with how long ago they were posted
- [ ] Results list shows the most recent status for each route
- [ ] Invalid input is rejected on the server

**#4 Sample data banner.** As a judge or user, I want to know the data is not official, so that nobody relies on it.
- [ ] Every page shows a banner stating routes and fares are SAMPLE data

**#5 Fare helper tests.** As a developer, I want tests for `formatFareRange`, so that fare display never breaks.
- [ ] Covers single fare, range, reversed inputs and invalid inputs

**#6 Recent routes.** As a returning rider, I want my last three searches on the home screen, so that I can repeat a trip in one tap.
- [ ] Last three From/To pairs saved on the device (no account needed)
- [ ] Tapping one runs the search; a Clear button removes them

## 5. Data model
- **Place**: id, name
- **Route**: id, name, mode (ROUTE_TAXI or BUS), fareMin, fareMax (JMD)
- **RouteStop**: route, place, order
- **Report**: route, status (RUNNING, DELAYED, FULL), note (140 max), createdAt

## 6. Non-goals (for the hackathon)
- Live GPS tracking of vehicles
- Payments or fare collection
- Official schedules or partnerships
- User accounts (reports are anonymous for the MVP)

## 7. Later (parking lot, issue #7)
- Sign-in with Clerk so reports are tied to a person (moderation, reputation)
- Map view of stops
- Multi-leg trips with a transfer at Half Way Tree or Parade
- Report moderation and rate limiting
- Push alerts when a saved route is delayed
- Partnership path for official route and fare data

## 8. Enterprise path (WWDD)
Built on the same stack it would scale on: Postgres with versioned migrations, server-side validation, a Dockerfile, CI on every pull request, Dependabot, and docs that keep themselves current.
