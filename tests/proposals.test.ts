import { describe, expect, it } from "vitest";
import { Proposals } from "@/collections/Proposals";

describe("proposal password field", () => {
  it("can be typed into in the admin", () => {
    const field = Proposals.fields.find((field) => "name" in field && field.name === "password");
    // Payload defaults virtual fields to read-only, so this has to be explicit.
    expect(field?.admin).toHaveProperty("readOnly", false);
  });
});
