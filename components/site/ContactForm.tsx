"use client";

import { useActionState } from "react";
import { sendContactMessage } from "@/app/(site)/actions";
import { HONEYPOT_FIELD, type ContactField, type ContactState } from "@/lib/contact";
import { Icon } from "../Icon";
import { Field } from "./Field";

const initial: ContactState = { status: "idle" };

export function ContactForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState(sendContactMessage, initial);

  if (state.status === "sent") {
    return (
      <p role="status" className="font-display text-title">
        Thank you. Your message is on its way.
      </p>
    );
  }

  // React clears a form after its action runs, so what was typed is handed back as the new defaults.
  const values = "values" in state ? state.values : undefined;
  const errors = state.status === "invalid" ? state.errors : {};
  const field = (name: ContactField) => ({ name, defaultValue: values?.[name], error: errors[name] });

  return (
    <form action={action} noValidate className="grid gap-10">
      <Field label="Name" autoComplete="name" {...field("name")} />
      <Field label="Email" type="email" autoComplete="email" {...field("email")} />
      <Field label="Message" multiline {...field("message")} />
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="flex flex-col items-start gap-4">
        <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-50">
          {pending ? "Sending…" : "Send message"}
          <Icon name="arrow-right" />
        </button>
        <p role="alert" className="text-sm text-state-error empty:hidden">
          {state.status === "invalid" && "Please check the fields above."}
          {state.status === "limited" && "That is several messages in a short time. Please try again in a few minutes."}
          {state.status === "failed" && (
            <>
              Your message could not be sent. Please email{" "}
              <a href={`mailto:${email}`} className="underline underline-offset-4">
                {email}
              </a>{" "}
              instead.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
