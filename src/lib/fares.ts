// Fare display helpers. Fares are stored as whole Jamaican dollars.
// Issue #5 asks for unit tests for this file (left open on purpose for the demo).

const amountFormat = new Intl.NumberFormat("en-JM", { maximumFractionDigits: 0 });

/** Formats whole Jamaican dollars, for example 1200 becomes "J$1,200". */
export function formatFare(amount: number): string {
  return `J$${amountFormat.format(amount)}`;
}

export function formatFareRange(min: number, max: number): string {
  if (!Number.isFinite(min) || !Number.isFinite(max) || min < 0 || max < 0) {
    throw new Error("Fares must be non-negative numbers");
  }
  const low = Math.min(min, max);
  const high = Math.max(min, max);
  return low === high ? formatFare(low) : `${formatFare(low)} to ${formatFare(high)}`;
}
