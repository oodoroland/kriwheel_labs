import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { FormField, fieldControlClasses, fieldErrorId } from "@/components/ui/form-field";
import { cn } from "@/lib/cn";

const input = cn(fieldControlClasses(), "h-12");

/** Static states of FormField; tab through to check focus. */
export function FormFieldShowcase() {
  return (
    <Section tone="surface">
      <Heading level={2} size="h3">
        Form field
      </Heading>
      <Text className="mt-2 max-w-reading">
        Persistent label, required marker, error under the control. Default, filled, invalid and disabled.
      </Text>
      <div className="mt-6 grid max-w-3xl gap-6 sm:grid-cols-2">
        <FormField id="ds-default" label="Your name" required>
          <input id="ds-default" required placeholder="John Doe" className={input} />
        </FormField>
        <FormField id="ds-filled" label="Email address" required>
          <input id="ds-filled" type="email" required defaultValue="ada@example.com" className={input} />
        </FormField>
        <FormField id="ds-invalid" label="Email address" required error="Please enter a valid email address, like you@example.com.">
          <input
            id="ds-invalid"
            type="email"
            required
            defaultValue="ada@"
            aria-invalid
            aria-describedby={fieldErrorId("ds-invalid")}
            className={cn(fieldControlClasses(true), "h-12")}
          />
        </FormField>
        <FormField id="ds-disabled" label="Company (optional)">
          <input id="ds-disabled" disabled placeholder="Not available" className={input} />
        </FormField>
      </div>
    </Section>
  );
}
