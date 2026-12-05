/** Whole amounts drop the pence: £3,000, but £3,000.50. */
export function formatMoney(amount: number, currency: string) {
  const whole = Number.isInteger(amount);
  return new Intl.NumberFormat("en-GB", { style: "currency", currency, minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2 }).format(amount);
}

/** Added in pence, so that 0.1 and 0.2 make 0.3. */
export const total = (items: { amount: number }[]) => items.reduce((sum, item) => sum + Math.round(item.amount * 100), 0) / 100;

/** Payload stores a chosen day as a moment; UTC keeps the day from shifting with the server's zone. */
export const formatDate = (value: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(value));
