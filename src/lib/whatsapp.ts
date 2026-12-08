import { site } from "@/content/site";

/** wa.me deep link with a pre-filled, URL-encoded message, or null if no number is configured. */
export function whatsappHref(message: string): string | null {
  if (!site.whatsappNumber) return null;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
