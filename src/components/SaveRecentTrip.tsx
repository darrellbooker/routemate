"use client";

import { useEffect } from "react";
import { addRecentTrip, parseRecentTrips, RECENT_TRIPS_KEY } from "@/lib/recentTrips";

// Issue #6: remembers a search on this device. Renders nothing.
export function SaveRecentTrip({ from, to }: { from: string; to: string }) {
  useEffect(() => {
    try {
      const trips = parseRecentTrips(localStorage.getItem(RECENT_TRIPS_KEY));
      localStorage.setItem(RECENT_TRIPS_KEY, JSON.stringify(addRecentTrip(trips, { from, to })));
    } catch {
      // Storage can be blocked (private mode); recent trips are optional.
    }
  }, [from, to]);

  return null;
}
