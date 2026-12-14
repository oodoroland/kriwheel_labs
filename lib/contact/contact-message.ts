/**
 * The contact form's data: reading, validation and the form's state. Pure (no
 * framework or path-alias imports) so it runs in the server action, the client
 * form and `node --test` alike.
 */

export type ContactField = "name" | "email" | "topic" | "message";
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

/** Server action result. Values come back so entered text survives an error (spec §6). */
export type ContactFormState =
  | { status: "idle" }
  | { status: "invalid"; values: ContactValues; errors: ContactErrors }
  | { status: "failed"; values: ContactValues }
  | { status: "sent" };

export const contactLimits = { name: 100, email: 254, message: 5000 } as const;

const emptyValues: ContactValues = { name: "", email: "", topic: "", message: "" };

// Deliberately loose: one @, something on each side, a dot in the domain.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Trimmed field values from submitted form data; anything missing or non-text becomes "". */
export function readContactValues(form: { get(name: string): unknown }): ContactValues {
  const read = (name: ContactField) => {
    const value = form.get(name);
    return typeof value === "string" ? value.trim() : "";
  };
  return { name: read("name"), email: read("email"), topic: read("topic"), message: read("message") };
}

/** Values to prefill the form with: the last submission's after an error, otherwise empty. */
export function formValues(state: ContactFormState): ContactValues {
  return state.status === "invalid" || state.status === "failed" ? state.values : emptyValues;
}

/** One message per invalid field; an empty object means the message can be sent. */
export function validateContactMessage(values: ContactValues, topics: readonly string[]): ContactErrors {
  const errors: ContactErrors = {};

  if (!values.name) errors.name = "Please enter your name.";
  else if (values.name.length > contactLimits.name) errors.name = `Please keep your name under ${contactLimits.name} characters.`;

  if (!values.email || values.email.length > contactLimits.email || !emailPattern.test(values.email)) {
    errors.email = "Please enter a valid email address, like you@example.com.";
  }

  if (!topics.includes(values.topic)) errors.topic = "Please choose what you’re reaching out about.";

  if (!values.message) errors.message = "Please tell us a little about your project or need.";
  else if (values.message.length > contactLimits.message) {
    errors.message = `Please keep your message under ${contactLimits.message} characters.`;
  }

  return errors;
}
