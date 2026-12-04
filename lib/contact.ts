import { z } from "zod";
import type { Limit } from "./rate-limit";

export const CONTACT_LIMIT: Limit = { scope: "contact", max: 3, windowMs: 10 * 60 * 1000 };

/** A field people never see. Only software that fills in every input gives it a value. */
export const HONEYPOT_FIELD = "website";

export const contactSchema = z.object({
  // Line breaks are collapsed because the name goes into the email subject.
  name: z
    .string()
    .transform((value) => value.replace(/\s+/g, " ").trim())
    .pipe(z.string().min(1, "Enter your name.").max(200, "Use at most 200 characters.")),
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
  message: z.string().trim().min(1, "Write a message.").max(5000, "Use at most 5,000 characters."),
});

export type ContactMessage = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactMessage;

export type ContactState =
  | { status: "idle" | "sent" }
  | { status: "invalid"; values: ContactMessage; errors: Partial<Record<ContactField, string>> }
  | { status: "limited" | "failed"; values: ContactMessage };

export interface ContactDeps {
  allow(): Promise<boolean>;
  save(message: ContactMessage): Promise<string | number>;
  send(message: ContactMessage): Promise<void>;
  mark(id: string | number, deliveryStatus: "sent" | "failed"): Promise<void>;
  report(error: unknown): void;
}

const text = (form: FormData, name: string) => {
  const value = form.get(name);
  return typeof value === "string" ? value : "";
};

/** Validate, check for spam, save, then send. Saving comes first, so a failed send loses nothing. */
export async function handleContact(form: FormData, deps: ContactDeps): Promise<ContactState> {
  // Tell a bot it succeeded, so it has no reason to try something else.
  if (text(form, HONEYPOT_FIELD)) return { status: "sent" };

  const values = { name: text(form, "name"), email: text(form, "email"), message: text(form, "message") };
  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const errors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) errors[issue.path[0] as ContactField] ??= issue.message;
    return { status: "invalid", values, errors };
  }

  try {
    if (!(await deps.allow())) return { status: "limited", values };
    const id = await deps.save(parsed.data);
    try {
      await deps.send(parsed.data);
    } catch (error) {
      await deps.mark(id, "failed");
      throw error;
    }
    // The email has gone; a bookkeeping failure must not invite the visitor to send it twice.
    await deps.mark(id, "sent").catch(deps.report);
    return { status: "sent" };
  } catch (error) {
    deps.report(error);
    return { status: "failed", values };
  }
}
