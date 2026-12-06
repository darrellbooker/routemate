"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db, schema } from "@/db";
import { REPORT_STATUSES } from "@/lib/reports";
import type { ReportStatus } from "@/db/schema";

// Issue #3: anonymous crowd reports. Validate every input on the server.
export async function createReport(routeId: string, formData: FormData) {
  const status = String(formData.get("status") ?? "") as ReportStatus;
  const note = String(formData.get("note") ?? "").trim().slice(0, 140);

  if (!REPORT_STATUSES.includes(status)) return;
  const [route] = await db
    .select({ id: schema.routes.id })
    .from(schema.routes)
    .where(eq(schema.routes.id, routeId))
    .limit(1);
  if (!route) return;

  await db.insert(schema.reports).values({ routeId, status, note: note || null });
  revalidatePath(`/routes/${routeId}`);
  revalidatePath("/routes");
}
