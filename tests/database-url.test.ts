import { describe, expect, it } from "vitest";
import { strictSsl } from "@/lib/database-url";

describe("strictSsl", () => {
  it("upgrades the ambiguous modes and keeps other parameters", () => {
    expect(strictSsl("postgresql://u:p@host/db?sslmode=require&channel_binding=require")).toBe(
      "postgresql://u:p@host/db?sslmode=verify-full&channel_binding=require",
    );
    expect(strictSsl("postgresql://u:p@host/db?a=1&sslmode=verify-ca")).toBe("postgresql://u:p@host/db?a=1&sslmode=verify-full");
  });
  it("leaves local and explicit settings alone", () => {
    for (const url of ["postgresql://localhost:5432/db", "postgresql://host/db?sslmode=disable"]) {
      expect(strictSsl(url)).toBe(url);
    }
  });
});
