import type { ContactValues } from "./contact-message";

/**
 * Hands a validated message to whoever reads it. Returns true only once the
 * message has really been accepted for delivery: the form shows success only
 * after this confirms (spec §6).
 *
 * NOT CONFIGURED: no email service yet, so every message fails and visitors are
 * pointed to the other ways to reach us. Connect a provider here before launch.
 */
export async function deliverContactMessage(message: ContactValues): Promise<boolean> {
  void message;
  return false;
}
