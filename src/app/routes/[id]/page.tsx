import Link from "next/link";
import { notFound } from "next/navigation";
import { asc, desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { formatFareRange } from "@/lib/fares";
import { MODE_LABEL, REPORT_STATUSES, STATUS_LABEL, timeAgo } from "@/lib/reports";
import { createReport } from "./actions";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ from?: string; to?: string }>;
};

export default async function RouteDetailPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { from, to } = await searchParams;

  const route = await db.query.routes.findFirst({
    where: eq(schema.routes.id, id),
    with: {
      stops: { orderBy: [asc(schema.routeStops.order)], with: { place: true } },
      reports: { orderBy: [desc(schema.reports.createdAt)], limit: 5 },
    },
  });
  if (!route) notFound();

  const report = createReport.bind(null, route.id);
  const backHref = from && to ? `/routes?from=${from}&to=${to}` : "/";

  return (
    <>
      <p><Link href={backHref}>Back to results</Link></p>
      <h1>{route.name}</h1>
      <div className="row">
        <span className="pill">{MODE_LABEL[route.mode]}</span>
        <span className="fare">{formatFareRange(route.fareMin, route.fareMax)}</span>
      </div>

      {/* Issue #2: ordered stop list, with the rider's trip highlighted */}
      <h2>Stops</h2>
      <ol className="stops card">
        {route.stops.map((s) => (
          <li key={s.id} className={s.placeId === from || s.placeId === to ? "on" : undefined}>
            {s.place.name}
          </li>
        ))}
      </ol>

      {/* Issue #3: crowd status reports */}
      <h2>Report status</h2>
      <form action={report} className="card">
        <div className="status-options" role="radiogroup" aria-label="Route status">
          {REPORT_STATUSES.map((s, i) => (
            <label key={s}>
              <input type="radio" name="status" value={s} required defaultChecked={i === 0} />
              <span>{STATUS_LABEL[s]}</span>
            </label>
          ))}
        </div>
        <label className="field">
          <span>Note (optional)</span>
          <input type="text" name="note" maxLength={140} placeholder="e.g. Long line at Half Way Tree" />
        </label>
        <button type="submit" className="btn block">Send update</button>
      </form>

      <h2>Latest updates</h2>
      {route.reports.length === 0 && <div className="card empty">No updates yet. Be the first.</div>}
      {route.reports.map((r) => (
        <div key={r.id} className="card row">
          <span className={`pill ${r.status}`}>{STATUS_LABEL[r.status]}</span>
          <span className="meta">{timeAgo(r.createdAt)}</span>
          {r.note && <span>{r.note}</span>}
        </div>
      ))}
    </>
  );
}
