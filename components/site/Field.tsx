"use client";

import { useId } from "react";

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  defaultValue?: string;
  error?: string;
  multiline?: boolean;
}

/** An underlined input with its label and error message. */
export function Field({ label, error, multiline, type = "text", ...input }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const props = {
    ...input,
    id,
    required: true,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    // 16px or more, so iOS does not zoom in when the field is focused.
    className: "w-full rounded-none border-b border-border-strong bg-transparent pt-1.5 pb-3.5 text-body outline-none placeholder:text-text-muted focus:border-border-focus focus-visible:shadow-[0_1px_0_var(--border-focus)] aria-invalid:border-state-error",
  };
  return (
    <div className="flex flex-col gap-2.5">
      <label htmlFor={id} className="label text-text-muted">
        {label}
      </label>
      {multiline ? <textarea {...props} rows={5} /> : <input {...props} type={type} />}
      {error && (
        <p id={errorId} className="text-sm text-state-error">
          {error}
        </p>
      )}
    </div>
  );
}
