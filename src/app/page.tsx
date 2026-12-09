import { asc } from "drizzle-orm";
import { db, schema } from "@/db";
import { RecentTrips } from "@/components/RecentTrips";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const places = await db.select().from(schema.places).orderBy(asc(schema.places.name));

  return (
    <>
      <h1>Where yuh going?</h1>
      <p className="lead">Pick where you are and where you need to be. We will show route taxis and buses that make the trip.</p>

      <form action="/routes" method="get" className="card">
        <label className="field">
          <span>From</span>
          <select name="from" required defaultValue="">
            <option value="" disabled>Choose a starting point</option>
            {places.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>To</span>
          <select name="to" required defaultValue="">
            <option value="" disabled>Choose a destination</option>
            {places.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </label>
        <button type="submit" className="btn block">Find routes</button>
      </form>

      <RecentTrips placeNames={Object.fromEntries(places.map((p) => [p.id, p.name]))} />
    </>
  );
}
