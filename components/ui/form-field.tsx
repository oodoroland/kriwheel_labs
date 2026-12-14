import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Shared look for text inputs, selects and textareas; pass `invalid` to show the error state. */
export function fieldControlClasses(invalid = false): string {
  return cn(
    "w-full rounded-sm border bg-surface px-4 text-body text-ink transition-colors duration-200",
    "placeholder:text-ink-muted hover:border-orchid",
    "focus-visible:border-purple",
    "disabled:cursor-not-allowed disabled:bg-lavender disabled:text-ink-muted",
    invalid ? "border-error" : "border-border",
  );
}

/** id of a field's error message, for the control's aria-describedby. */
export function fieldErrorId(id: string): string {
  return `${id}-error`;
}

type FormFieldProps = {
  /** id of the control inside, which the label points to. */
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
};

/**
 * A persistent label above a control, with an error message under it (spec §6).
 * The control sets its own id, `required`, `aria-invalid` and, when there is an
 * error, `aria-describedby={fieldErrorId(id)}`.
 */
export function FormField({ id, label, required = false, error, className, children }: FormFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-small font-semibold text-ink">
        {label}
        {/* Screen readers hear "required" from the control itself. */}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-error">
            *
          </span>
        )}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={fieldErrorId(id)} className="mt-1.5 text-small text-error">
          {error}
        </p>
      )}
    </div>
  );
}
