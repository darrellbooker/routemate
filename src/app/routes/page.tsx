import Link from "next/link";
import { desc } from "drizzle-orm";
import { db, schema } from "@/db";
import { findRoutes } from "@/lib/search";
import { formatFareRange } from "@/lib/fares";
import { MODE_LABEL, STATUS_LABEL, timeAgo } from "@/lib/reports";
import { SaveRecentTrip } from "@/components/SaveRecentTrip";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ from?: string; to?: string }> };

export default async function RoutesPage({ searchParams }: Props) {
  const { from = "", to = "" } = await searchParams;

  const [places, routes] = await Promise.all([
    db.select().from(schema.places),
    db.query.routes.findMany({
      with: {
        stops: { columns: { placeId: true, order: true } },
        reports: { orderBy: [desc(schema.reports.createdAt)], limit: 1 },
      },
    }),
  ]);

  const placeName = (id: string) => places.find((p) => p.id === id)?.name ?? id;
  const matches = findRoutes(from, to, routes);
  const isKnownTrip = from !== to && places.some((p) => p.id === from) && places.some((p) => p.id === to);

  return (
    <>
      {isKnownTrip && <SaveRecentTrip from={from} to={to} />}
      <h1>{placeName(from)} to {placeName(to)}</h1>
      <p className="lead">
        {matches.length} {matches.length === 1 ? "option" : "options"} found. <Link href="/">Change trip</Link>
      </p>

      {matches.length === 0 && (
        <div className="card empty">
          No single route makes this trip yet. Try a nearby stop, or change at Half Way Tree or Parade.
        </div>
      )}

      {matches.map((m) => {
        const route = routes.find((r) => r.id === m.routeId)!;
        const latest = route.reports[0];
        return (
          <Link key={route.id} href={`/routes/${route.id}?from=${from}&to=${to}`} className="card">
            <div className="row" style={{ justifyContent: "space-between" }}>
              <strong>{route.name}</strong>
              <span className="pill">{MODE_LABEL[route.mode]}</span>
            </div>
            <div className="row" style={{ marginTop: 8 }}>
              <span className="fare">{formatFareRange(route.fareMin, route.fareMax)}</span>
              <span className="meta">{m.stopsBetween} {m.stopsBetween === 1 ? "stop" : "stops"}</span>
            </div>
            <div className="row meta" style={{ marginTop: 8 }}>
              {latest ? (
                <>
                  <span className={`pill ${latest.status}`}>{STATUS_LABEL[latest.status]}</span>
                  <span>updated {timeAgo(latest.createdAt)}</span>
                </>
              ) : (
                <span>No crowd updates yet</span>
              )}
            </div>
          </Link>
        );
      })}
    </>
  );
}
