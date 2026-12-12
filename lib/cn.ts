type ClassValue = string | false | null | undefined;

/**
 * Joins class names, skipping falsy values.
 * Does not resolve Tailwind conflicts: pass overrides that don't clash with a
 * component's own classes, or add a variant to the component instead.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
