import { site } from "../src/data/site";

/**
 * WhatsApp is GATED on site.whatsappNumber.
 * It is currently null (landline 0431 422 0198 must NOT be assumed to be
 * WhatsApp), so every helper below returns null and no WhatsApp UI renders.
 */
export function whatsappLink(message = "Hi! I'd like to book a table."): string | null {
  if (!site.whatsappNumber) return null;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const hasWhatsApp = site.whatsappNumber !== null;
