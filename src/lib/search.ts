// Pure route matching logic, kept free of the database so it is easy to test.

export type RouteForSearch = {
  id: string;
  stops: { placeId: string; order: number }[];
};

export type RouteMatch = {
  routeId: string;
  /** Number of stops travelled from boarding to destination. */
  stopsBetween: number;
  /** True when the trip runs against the listed stop order (route taxis run both ways). */
  reversed: boolean;
};

export function findRoutes(from: string, to: string, routes: RouteForSearch[]): RouteMatch[] {
  if (!from || !to || from === to) return [];

  const matches: RouteMatch[] = [];
  for (const route of routes) {
    const fromStop = route.stops.find((s) => s.placeId === from);
    const toStop = route.stops.find((s) => s.placeId === to);
    if (!fromStop || !toStop) continue;
    matches.push({
      routeId: route.id,
      stopsBetween: Math.abs(toStop.order - fromStop.order),
      reversed: toStop.order < fromStop.order,
    });
  }

  // Fewest stops first: the most direct option leads.
  return matches.sort((a, b) => a.stopsBetween - b.stopsBetween);
}
