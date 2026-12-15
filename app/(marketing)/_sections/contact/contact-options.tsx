import { CalendarDays, Mail, MapPin, MessageCircle, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { NavLink } from "@/content/site";
import { contactDetails } from "@/content/site";
import { footer } from "@/content/footer";
import { SocialIcon } from "@/components/layout/social-icons";
import { ButtonLink } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

/** action: the booking button; left out while there's no booking page (it would point back at this form). */
type ContactOptionsProps = { heading: string; text: string; action?: NavLink };

const linkClasses = "text-body text-ink-body underline-offset-4 hover:text-purple hover:underline";

/** Other ways to reach us beside the form: book a call, email, WhatsApp, offices and social profiles. */
export function ContactOptions({ heading, text, action }: ContactOptionsProps) {
  const { email, emailSubject, whatsapp, locations, workingModes } = contactDetails;
  return (
    <div>
      <Heading level={2} size="h3">
        {heading}
      </Heading>
      <Text className="mt-3">{text}</Text>
      {action && (
        <ButtonLink href={action.href} variant="secondary" size="lg" className="mt-6">
          <CalendarDays aria-hidden="true" className="size-5" />
          {action.label}
        </ButtonLink>
      )}

      <ul className="mt-8 flex flex-col gap-6 border-t border-border pt-8">
        <ContactItem icon={Mail} title="Email us">
          <a href={`mailto:${email}?subject=${encodeURIComponent(emailSubject)}`} className={linkClasses}>
            {email}
          </a>
        </ContactItem>
        <ContactItem icon={MessageCircle} title="Chat on WhatsApp">
          <a href={whatsapp.href} target="_blank" rel="noopener noreferrer" className={linkClasses}>
            {whatsapp.display}
            <span className="sr-only"> (opens WhatsApp)</span>
          </a>
        </ContactItem>
        <ContactItem icon={MapPin} title={locations.length > 1 ? "Our locations" : "Our location"}>
          {locations.map((location) => (
            <span key={location} className="block text-body text-ink-body">
              {location}
            </span>
          ))}
          <span className="block text-small text-ink-muted">{workingModes}</span>
        </ContactItem>
      </ul>

      <ul aria-label="Social profiles" className="mt-8 flex gap-3">
        {footer.social.map((item) => (
          <li key={item.network}>
            <a
              href={item.href}
              aria-label={item.label}
              className="grid size-11 place-items-center rounded-sm border border-border bg-surface text-ink transition-colors duration-200 hover:border-purple hover:text-purple"
            >
              <SocialIcon network={item.network} className="size-5" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactItem({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-5">
      <Icon aria-hidden="true" className="mt-0.5 size-8 shrink-0 text-purple" strokeWidth={1.5} />
      <div>
        <p className="text-body-lg font-bold text-ink">{title}</p>
        <div className="mt-0.5">{children}</div>
      </div>
    </li>
  );
}
