"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { parseRecentTrips, RECENT_TRIPS_KEY, type RecentTrip } from "@/lib/recentTrips";

type Props = { placeNames: Record<string, string> };

// Issue #6: the last three searches on this device, newest first. Needs JavaScript; the search form does not.
export function RecentTrips({ placeNames }: Props) {
  const [trips, setTrips] = useState<RecentTrip[]>([]);

  useEffect(() => {
    try {
      setTrips(parseRecentTrips(localStorage.getItem(RECENT_TRIPS_KEY)));
    } catch {
      setTrips([]);
    }
  }, []);

  const known = trips.filter((t) => placeNames[t.from] && placeNames[t.to]);
  if (known.length === 0) return null;

  function clear() {
    try {
      localStorage.removeItem(RECENT_TRIPS_KEY);
    } catch {
      // Ignore blocked storage; still clear the list on screen.
    }
    setTrips([]);
  }

  return (
    <section className="card" aria-labelledby="recent-trips-heading">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h2 id="recent-trips-heading" className="card-title">Recent trips</h2>
        <button type="button" className="btn secondary" onClick={clear}>Clear</button>
      </div>
      <ul className="recent-trips">
        {known.map((t) => (
          <li key={`${t.from}-${t.to}`}>
            <Link href={`/routes?from=${encodeURIComponent(t.from)}&to=${encodeURIComponent(t.to)}`}>
              {placeNames[t.from]} to {placeNames[t.to]}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
