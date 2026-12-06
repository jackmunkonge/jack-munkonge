"use client";

import { useActionState, useId } from "react";
import type { UnlockState } from "@/app/(site)/[proposal]/actions";
import { Icon } from "../Icon";

interface GateProps {
  clientName: string;
  /** Where to write if the password has been lost. */
  email: string;
  action: (previous: UnlockState, form: FormData) => Promise<UnlockState>;
}

const initial: UnlockState = { status: "idle" };

export function Gate({ clientName, email, action }: GateProps) {
  const [state, submit, pending] = useActionState(action, initial);
  const id = useId();
  const messageId = `${id}-message`;
  const failed = state.status !== "idle";
  const wrong = state.status === "wrong";

  return (
    <div className="page-x flex min-h-dvh flex-col items-center justify-between">
      <p className="label w-full py-7 text-right text-text-muted">Private proposal</p>
      <div className="flex w-full max-w-sm flex-col items-center py-10">
        {/* The accessible name keeps the "Prepared for" wording; the client's name is the large part. */}
        <h1 className="flex flex-col items-center gap-4 text-center text-balance wrap-break-word">
          <span className="label text-text-muted">Prepared for</span>{" "}
          <span className="font-display text-title">{clientName}</span>
        </h1>
        <form action={submit} className="mt-10 w-full">
          <label htmlFor={id} className="sr-only">
            Password
          </label>
          <div className={`flex items-center border-b ${wrong ? "border-state-error" : "border-border-strong focus-within:border-border-focus focus-within:shadow-[0_1px_0_var(--border-focus)]"}`}>
            {/* 16px or more, so iOS does not zoom in when the field is focused. */}
            <input
              id={id}
              name="password"
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              required
              aria-invalid={wrong || undefined}
              aria-describedby={failed ? messageId : undefined}
              className="min-h-12 min-w-0 flex-1 rounded-none bg-transparent text-body outline-none placeholder:text-text-muted"
            />
            <button type="submit" disabled={pending} aria-label="Open the proposal" className="flex size-12 shrink-0 items-center justify-end transition-colors hover:text-text-accent disabled:opacity-40">
              <Icon name="arrow-right" size={24} />
            </button>
          </div>
          <p id={messageId} role="alert" className="mt-4 text-center text-sm text-state-error empty:hidden">
            {!pending && state.status === "wrong" && "That password is not right."}
            {!pending && state.status === "limited" && "Too many attempts. Please try again in a few minutes."}
          </p>
        </form>
      </div>
      <p className="pt-7 pb-10 text-center text-sm text-text-muted">
        Lost the password? Write to{" "}
        <a href={`mailto:${email}`} className="underline underline-offset-4">
          {email}
        </a>
        .
      </p>
    </div>
  );
}
