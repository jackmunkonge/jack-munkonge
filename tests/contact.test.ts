import { describe, expect, it, vi } from "vitest";
import { HONEYPOT_FIELD, handleContact, type ContactDeps } from "@/lib/contact";
import { contactEmail } from "@/lib/contact-email";

const valid = { name: "Ada Lovelace", email: "ada@example.com", message: "Hello" };

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
};

const fakes = (overrides: Partial<ContactDeps> = {}) => ({
  allow: vi.fn(async () => true),
  save: vi.fn(async () => 7),
  send: vi.fn(async () => {}),
  mark: vi.fn(async () => {}),
  report: vi.fn(),
  ...overrides,
});

describe("handleContact", () => {
  it("saves before sending and records the delivery", async () => {
    const order: string[] = [];
    const deps = fakes({
      save: vi.fn(async () => (order.push("save"), 7)),
      send: vi.fn(async () => void order.push("send")),
    });
    expect(await handleContact(form(valid), deps)).toEqual({ status: "sent" });
    expect(order).toEqual(["save", "send"]);
    expect(deps.mark).toHaveBeenCalledWith(7, "sent");
  });
  it("trims input and keeps the name on one line", async () => {
    const deps = fakes();
    await handleContact(form({ name: "  Ada\r\nLovelace ", email: " ada@example.com ", message: " Hello " }), deps);
    expect(deps.save).toHaveBeenCalledWith(valid);
  });
  it("reports each invalid field, returns what was typed and spends no attempt", async () => {
    const deps = fakes();
    const state = await handleContact(form({ name: " ", email: "nope", message: "x".repeat(5001) }), deps);
    expect(state.status).toBe("invalid");
    if (state.status !== "invalid") return;
    expect(Object.keys(state.errors).sort()).toEqual(["email", "message", "name"]);
    expect(state.values.email).toBe("nope");
    expect(deps.allow).not.toHaveBeenCalled();
    expect(deps.save).not.toHaveBeenCalled();
  });
  it("pretends to succeed when the honeypot is filled, and does nothing", async () => {
    const deps = fakes();
    expect(await handleContact(form({ ...valid, [HONEYPOT_FIELD]: "http://spam.example" }), deps)).toEqual({ status: "sent" });
    for (const call of [deps.allow, deps.save, deps.send]) expect(call).not.toHaveBeenCalled();
  });
  it("refuses a rate-limited visitor without saving", async () => {
    const deps = fakes({ allow: vi.fn(async () => false) });
    expect((await handleContact(form(valid), deps)).status).toBe("limited");
    expect(deps.save).not.toHaveBeenCalled();
  });
  it("keeps the saved message and marks it failed when sending fails", async () => {
    const deps = fakes({ send: vi.fn(async () => Promise.reject(new Error("down"))) });
    expect((await handleContact(form(valid), deps)).status).toBe("failed");
    expect(deps.mark).toHaveBeenCalledWith(7, "failed");
    expect(deps.report).toHaveBeenCalled();
  });
  it("still reports success if only the bookkeeping fails", async () => {
    const deps = fakes({ mark: vi.fn(async () => Promise.reject(new Error("db"))) });
    expect(await handleContact(form(valid), deps)).toEqual({ status: "sent" });
  });
});

describe("contactEmail", () => {
  it("goes to the site's address, replies to the visitor and escapes markup", () => {
    const email = contactEmail({ ...valid, message: "<img src=x>" });
    expect(email.to).toBe("contact@jackmunkonge.com");
    expect(email.replyTo).toBe(valid.email);
    expect(email.html).not.toContain("<img");
  });
});
