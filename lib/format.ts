/** Payload stores a chosen day as a moment; UTC keeps the day from shifting with the server's zone. */
export const formatDate = (value: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(value));
