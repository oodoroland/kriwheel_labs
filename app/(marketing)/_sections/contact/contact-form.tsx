"use client";

import Link from "next/link";
import { useActionState } from "react";
import { TrackEvent } from "@/components/analytics/track-event";
import { ArrowUpRight, ChevronDown, CircleCheck } from "lucide-react";
import { contactLimits, formValues, type ContactFormState } from "@/lib/contact/contact-message";
import { sendContactMessage } from "../../contact/actions";
import { Button } from "@/components/ui/button";
import { FormField, fieldControlClasses, fieldErrorId } from "@/components/ui/form-field";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { routes } from "@/content/routes";
import { cn } from "@/lib/cn";

type ContactFormCopy = {
  heading: string;
  labels: Record<"name" | "email" | "topic" | "message", string>;
  placeholders: Record<"name" | "email" | "topic" | "message", string>;
  topics: readonly string[];
  submit: string;
  /** Under the button, before the privacy policy link. */
  privacyNote: string;
  sent: { heading: string; text: string };
  failed: string;
};

const initialState: ContactFormState = { status: "idle" };

/**
 * The enquiry form. Browser validation catches empty and malformed fields first;
 * the server checks again and its errors show under each field. Entered text
 * survives an error, and success shows only after the server confirms delivery.
 * Works without JS as a plain form post.
 */
export function ContactForm({ copy }: { copy: ContactFormCopy }) {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);

  if (state.status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <CircleCheck aria-hidden="true" className="size-10 text-success" strokeWidth={1.5} />
        <Heading level={2} size="h3">
          {copy.sent.heading}
        </Heading>
        <Text size="body-lg">{copy.sent.text}</Text>
        <TrackEvent name="generate_lead" params={{ method: "contact_form" }} />
      </div>
    );
  }

  const values = formValues(state);
  const errors = state.status === "invalid" ? state.errors : {};
  // Keyed by submission so fields remount with the returned values (React resets a form after its action).
  const formKey = state.status === "idle" ? "idle" : JSON.stringify(values);

  const control = (field: keyof ContactFormCopy["labels"]) => ({
    id: `contact-${field}`,
    name: field,
    required: true,
    defaultValue: values[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? fieldErrorId(`contact-${field}`) : undefined,
  });

  return (
    <form key={formKey} action={formAction} className="flex flex-col gap-6">
      <Heading level={2} size="h3">
        {copy.heading}
      </Heading>

      <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
        <FormField id="contact-name" label={copy.labels.name} required error={errors.name}>
          <input
            {...control("name")}
            type="text"
            autoComplete="name"
            maxLength={contactLimits.name}
            placeholder={copy.placeholders.name}
            className={cn(fieldControlClasses(!!errors.name), "h-12")}
          />
        </FormField>
        <FormField id="contact-email" label={copy.labels.email} required error={errors.email}>
          <input
            {...control("email")}
            type="email"
            autoComplete="email"
            maxLength={contactLimits.email}
            placeholder={copy.placeholders.email}
            className={cn(fieldControlClasses(!!errors.email), "h-12")}
          />
        </FormField>
      </div>

      <FormField id="contact-topic" label={copy.labels.topic} required error={errors.topic}>
        <div className="relative">
          <select {...control("topic")} className={cn(fieldControlClasses(!!errors.topic), "h-12 appearance-none pr-11")}>
            <option value="" disabled>
              {copy.placeholders.topic}
            </option>
            {copy.topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-ink"
          />
        </div>
      </FormField>

      <FormField id="contact-message" label={copy.labels.message} required error={errors.message}>
        <textarea
          {...control("message")}
          rows={5}
          maxLength={contactLimits.message}
          placeholder={copy.placeholders.message}
          className={cn(fieldControlClasses(!!errors.message), "min-h-32 resize-y py-3")}
        />
      </FormField>

      {state.status === "failed" && (
        <p role="alert" className="rounded-sm border border-error/30 bg-error/5 px-4 py-3 text-small text-error">
          {copy.failed}
        </p>
      )}

      <Button type="submit" variant="dark" size="lg" fullWidth loading={pending}>
        {copy.submit}
        <ArrowUpRight aria-hidden="true" className="size-5" />
      </Button>
      <p className="-mt-2 text-small text-ink-muted">
        {copy.privacyNote}{" "}
        <Link href={routes.privacy} className="font-semibold text-purple underline underline-offset-4 hover:no-underline">
          Privacy policy
        </Link>
      </p>
    </form>
  );
}
