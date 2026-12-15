"use server";

import { contactPage } from "@/content/pages/contact";
import { readContactValues, validateContactMessage, type ContactFormState } from "@/lib/contact/contact-message";
import { deliverContactMessage } from "@/lib/contact/deliver-contact-message";

/** Contact form submission: validates again on the server, then delivers. */
export async function sendContactMessage(_previous: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const values = readContactValues(formData);
  const errors = validateContactMessage(values, contactPage.form.topics);
  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };

  const delivered = await deliverContactMessage(values);
  return delivered ? { status: "sent" } : { status: "failed", values };
}
