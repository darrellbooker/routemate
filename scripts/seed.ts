// SAMPLE DATA ONLY. Routes, stops and fares below are illustrative for a demo.
// They are not official JUTC or route taxi information.
// Rebuilds the data from scratch, so it doubles as the hackathon "backup and restore".
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "../src/db/schema";

const { places, routes, routeStops, reports } = schema;

const PLACES = [
  ["hwt", "Half Way Tree"],
  ["papine", "Papine"],
  ["uwi", "UWI Mona"],
  ["liguanea", "Liguanea"],
  ["crossroads", "Cross Roads"],
  ["newkingston", "New Kingston"],
  ["parade", "Downtown (Parade)"],
  ["constantspring", "Constant Spring"],
  ["portmore", "Portmore"],
  ["spanishtown", "Spanish Town"],
] as const;

const ROUTES: { id: string; name: string; mode: schema.TransitMode; fareMin: number; fareMax: number; stops: string[] }[] = [
  { id: "taxi-hwt-papine", name: "Half Way Tree to Papine", mode: "ROUTE_TAXI", fareMin: 200, fareMax: 250, stops: ["hwt", "liguanea", "uwi", "papine"] },
  { id: "taxi-parade-hwt", name: "Parade to Half Way Tree", mode: "ROUTE_TAXI", fareMin: 180, fareMax: 220, stops: ["parade", "crossroads", "newkingston", "hwt"] },
  { id: "taxi-hwt-constantspring", name: "Half Way Tree to Constant Spring", mode: "ROUTE_TAXI", fareMin: 150, fareMax: 200, stops: ["hwt", "constantspring"] },
  { id: "bus-parade-papine", name: "Parade to Papine (Express)", mode: "BUS", fareMin: 100, fareMax: 100, stops: ["parade", "crossroads", "liguanea", "uwi", "papine"] },
  { id: "bus-portmore-hwt", name: "Portmore to Half Way Tree", mode: "BUS", fareMin: 120, fareMax: 120, stops: ["portmore", "parade", "crossroads", "hwt"] },
  { id: "taxi-spanishtown-parade", name: "Spanish Town to Parade", mode: "ROUTE_TAXI", fareMin: 300, fareMax: 400, stops: ["spanishtown", "portmore", "parade"] },
];

async function main() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const db = drizzle(pool, { schema });

  await db.delete(reports);
  await db.delete(routeStops);
  await db.delete(routes);
  await db.delete(places);

  await db.insert(places).values(PLACES.map(([id, name]) => ({ id, name })));
  await db.insert(routes).values(ROUTES.map(({ stops: _stops, ...r }) => r));
  await db.insert(routeStops).values(
    ROUTES.flatMap((r) => r.stops.map((placeId, order) => ({ routeId: r.id, placeId, order }))),
  );

  const minutesAgo = (m: number) => new Date(Date.now() - m * 60_000);
  const REPORTS = [
    { routeId: "taxi-hwt-papine", status: "RUNNING" as const, note: "Plenty taxis at HWT", createdAt: minutesAgo(6) },
    { routeId: "bus-parade-papine", status: "DELAYED" as const, note: "Traffic by Cross Roads", createdAt: minutesAgo(18) },
    { routeId: "bus-portmore-hwt", status: "FULL" as const, createdAt: minutesAgo(25) },
  ];
  await db.insert(reports).values(REPORTS);

  console.log(`Seeded ${PLACES.length} places, ${ROUTES.length} routes, ${REPORTS.length} reports (SAMPLE data).`);
  await pool.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
