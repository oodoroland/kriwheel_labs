import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/**
 * Button variants (spec §5):
 * - commercial: apricot, for sales actions (Get a Proposal, Let's talk)
 * - functional: deep purple, for task completion (Confirm Booking, Submit)
 * - dark: midnight, for primary actions on warm/peach surfaces
 * - secondary / secondaryOnDark: outlined, for light and dark surfaces
 * - tertiary: text link with optional arrow
 * - destructive: red, always with an explicit label
 */
export type ButtonVariant =
  | "commercial"
  | "functional"
  | "dark"
  | "secondary"
  | "secondaryOnDark"
  | "tertiary"
  | "destructive";

export type ButtonSize = "xs" | "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-body font-semibold text-body " +
  "transition duration-200 ease-standard active:translate-y-px " +
  "disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50";

const variantClasses: Record<ButtonVariant, string> = {
  commercial: "rounded-button bg-apricot text-ink hover:bg-peach active:bg-apricot",
  functional: "rounded-button bg-purple text-white hover:bg-royal active:bg-purple",
  dark: "rounded-button bg-midnight text-white hover:bg-purple active:bg-midnight",
  secondary:
    "rounded-button border border-purple text-purple hover:bg-lavender active:bg-border",
  secondaryOnDark:
    "rounded-button border border-white/60 text-white hover:bg-white/10 active:bg-white/20",
  tertiary:
    "min-h-11 text-purple underline-offset-4 hover:underline active:text-royal",
  destructive: "rounded-button bg-error text-white hover:opacity-90 active:opacity-100",
};

// sm keeps the 44px minimum touch target (spec §5); use it in dense UI like the header.
// xs looks 36px tall for compact UI (the cookie banner); its invisible ::after extends the
// tap area to 44px. Leave 4px around it (gap-2 between buttons is enough).
const sizeClasses: Record<ButtonSize, string> = {
  xs: "relative h-9 px-3.5 text-small after:absolute after:-inset-1",
  sm: "h-11 px-4 text-small",
  md: "h-12 px-5",
  lg: "h-14 px-7 text-body-lg",
};

type StyleOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
};

/** Class string for any element that should look like a button. */
export function buttonClasses({
  variant = "commercial",
  size = "md",
  fullWidth = false,
  className,
}: StyleOptions = {}): string {
  return cn(
    base,
    variantClasses[variant],
    variant !== "tertiary" && sizeClasses[size],
    fullWidth && "w-full",
    className,
  );
}

type ButtonProps = ComponentProps<"button"> &
  StyleOptions & {
    /** Shows a spinner and blocks further clicks (prevents duplicate submits). */
    loading?: boolean;
  };

export function Button({
  variant,
  size,
  fullWidth,
  loading = false,
  disabled,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & StyleOptions;

/** A navigation link styled as a button. Use for actions that change page. */
export function ButtonLink({ variant, size, fullWidth, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses({ variant, size, fullWidth, className })} {...props} />;
}

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
    />
  );
}
