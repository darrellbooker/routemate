import { defineConfig } from "drizzle-kit";

// Same config locally, in Codespaces, and against cloud Postgres. Only DATABASE_URL changes.
export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url: process.env.DATABASE_URL ?? "" },
});
