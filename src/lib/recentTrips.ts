// Issue #6: the last few From/To searches, kept on the device in localStorage.
export type RecentTrip = { from: string; to: string };

export const RECENT_TRIPS_KEY = "routemate:recent-trips";
export const MAX_RECENT_TRIPS = 3;

/** Puts the trip first, drops any duplicate of it and keeps at most `max` trips. */
export function addRecentTrip(trips: RecentTrip[], trip: RecentTrip, max = MAX_RECENT_TRIPS): RecentTrip[] {
  if (!trip.from || !trip.to || trip.from === trip.to) return trips.slice(0, max);
  const rest = trips.filter((t) => !(t.from === trip.from && t.to === trip.to));
  return [trip, ...rest].slice(0, max);
}

/** Reads stored trips safely: bad JSON or bad entries are ignored. */
export function parseRecentTrips(raw: string | null, max = MAX_RECENT_TRIPS): RecentTrip[] {
  if (!raw) return [];
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];
  return data
    .filter(
      (t): t is RecentTrip =>
        typeof t === "object" && t !== null && typeof t.from === "string" && typeof t.to === "string",
    )
    .map(({ from, to }) => ({ from, to }))
    .reduceRight<RecentTrip[]>((acc, t) => addRecentTrip(acc, t, Infinity), [])
    .slice(0, max);
}
