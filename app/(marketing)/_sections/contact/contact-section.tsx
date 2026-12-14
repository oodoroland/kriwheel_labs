import { contactPage } from "@/content/pages/contact";
import { Section } from "@/components/ui/section";
import { ContactForm } from "./contact-form";
import { ContactOptions } from "./contact-options";

/** The form in a card beside the other ways to reach us. Side by side from lg, form first below it. */
export function ContactSection() {
  const { form, options } = contactPage;
  return (
    <Section spacing="compact">
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
        <div className="surface-light rounded-visual border border-border bg-surface p-6 shadow-subtle md:p-8 lg:col-span-7">
          <ContactForm copy={form} />
        </div>
        <div className="lg:col-span-5 lg:pt-4">
          <ContactOptions {...options} />
        </div>
      </div>
    </Section>
  );
}
