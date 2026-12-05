"use client";

import { useActionState, useId } from "react";
import type { UnlockState } from "@/app/(site)/[proposal]/actions";

interface GateProps {
  clientName: string;
  action: (previous: UnlockState, form: FormData) => Promise<UnlockState>;
}

const initial: UnlockState = { status: "idle" };

export function Gate({ clientName, action }: GateProps) {
  const [state, submit, pending] = useActionState(action, initial);
  const id = useId();
  const messageId = `${id}-message`;
  const failed = state.status !== "idle";

  return (
    <div className="page-x flex min-h-dvh flex-col items-center justify-center py-16">
      <div className="w-full max-w-sm">
        <h1 className="label text-center text-balance wrap-break-word text-text-muted">Prepared for {clientName}</h1>
        <form action={submit} className="mt-10">
          <label htmlFor={id} className="sr-only">
            Password
          </label>
          <div className="flex items-center border-b border-border-strong focus-within:border-text-primary focus-within:shadow-[0_1px_0_var(--text-primary)]">
            {/* 16px or more, so iOS does not zoom in when the field is focused. */}
            <input
              id={id}
              name="password"
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              required
              aria-invalid={state.status === "wrong" || undefined}
              aria-describedby={failed ? messageId : undefined}
              className="min-h-12 min-w-0 flex-1 rounded-none bg-transparent text-body outline-none placeholder:text-text-muted"
            />
            <button type="submit" disabled={pending} aria-label="Open the proposal" className="flex size-12 shrink-0 items-center justify-end disabled:opacity-40">
              <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.25">
                <path d="M3 12h17m-6-6 6 6-6 6" />
              </svg>
            </button>
          </div>
          <p id={messageId} role="alert" className="mt-4 text-center text-sm">
            {!pending && state.status === "wrong" && "That password is not right."}
            {!pending && state.status === "limited" && "Too many attempts. Please try again in a few minutes."}
          </p>
        </form>
      </div>
    </div>
  );
}
