// RouteMate data model. Postgres locally, Postgres in the cloud, Postgres at scale.
// Every change goes through a migration: edit this file, then `npm run db:generate`.
import { relations } from "drizzle-orm";
import { index, integer, pgEnum, pgTable, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/pg-core";

export const transitMode = pgEnum("transit_mode", ["ROUTE_TAXI", "BUS"]);
export const reportStatus = pgEnum("report_status", ["RUNNING", "DELAYED", "FULL"]);

export const places = pgTable("places", {
  id: text("id").primaryKey(),
  name: text("name").notNull().unique(),
});

export const routes = pgTable("routes", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  mode: transitMode("mode").notNull(),
  fareMin: integer("fare_min").notNull(), // Jamaican dollars (SAMPLE data)
  fareMax: integer("fare_max").notNull(), // Jamaican dollars (SAMPLE data)
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const routeStops = pgTable(
  "route_stops",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    routeId: text("route_id").notNull().references(() => routes.id, { onDelete: "cascade" }),
    placeId: text("place_id").notNull().references(() => places.id),
    order: integer("stop_order").notNull(),
  },
  (t) => [uniqueIndex("route_stops_route_order").on(t.routeId, t.order), index("route_stops_place").on(t.placeId)],
);

export const reports = pgTable(
  "reports",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    routeId: text("route_id").notNull().references(() => routes.id, { onDelete: "cascade" }),
    status: reportStatus("status").notNull(),
    note: varchar("note", { length: 140 }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("reports_route_created").on(t.routeId, t.createdAt)],
);

export const routesRelations = relations(routes, ({ many }) => ({
  stops: many(routeStops),
  reports: many(reports),
}));

export const routeStopsRelations = relations(routeStops, ({ one }) => ({
  route: one(routes, { fields: [routeStops.routeId], references: [routes.id] }),
  place: one(places, { fields: [routeStops.placeId], references: [places.id] }),
}));

export const reportsRelations = relations(reports, ({ one }) => ({
  route: one(routes, { fields: [reports.routeId], references: [routes.id] }),
}));

export type TransitMode = (typeof transitMode.enumValues)[number];
export type ReportStatus = (typeof reportStatus.enumValues)[number];
