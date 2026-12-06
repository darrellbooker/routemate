import type { ReportStatus, TransitMode } from "@/db/schema";

export const STATUS_LABEL: Record<ReportStatus, string> = {
  RUNNING: "Running",
  DELAYED: "Delayed",
  FULL: "Full",
};

export const MODE_LABEL: Record<TransitMode, string> = {
  ROUTE_TAXI: "Route taxi",
  BUS: "Bus",
};

export const REPORT_STATUSES: ReportStatus[] = ["RUNNING", "DELAYED", "FULL"];

export function timeAgo(date: Date, now: Date = new Date()): string {
  const minutes = Math.max(0, Math.round((now.getTime() - date.getTime()) / 60_000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;
  return `${Math.round(hours / 24)} days ago`;
}
