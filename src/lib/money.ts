/**
 * Money in Pola is stored as integer cents (Rs 1,450 = 145000).
 * Integers keep every sum exact; binary floats do not (0.1 + 0.2 !== 0.3).
 */

const wholeRupees = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const withCents = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Formats integer cents for display: 145000 → "Rs 1,450", 145050 → "Rs 1,450.50". */
export function formatPrice(cents: number): string {
  if (!Number.isInteger(cents)) {
    throw new RangeError(`Price must be integer cents, got ${cents}`);
  }
  const rupees = cents / 100;
  const format = cents % 100 === 0 ? wholeRupees : withCents;
  return `Rs ${format.format(rupees)}`;
}
