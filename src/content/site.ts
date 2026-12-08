import type { Localized } from "./types";

/**
 * Verified agency facts. Sources (checked 8 Dec 2026):
 * - Instagram bio, @legend.travel: email, both phone lines, story highlights.
 * - Facebook page, legendtravel.lt: "Rabat", mobile +212 658-941228, "Travel with confidence".
 * No street address is published, so no map or postal address is rendered.
 */
export const site = {
  name: "Legend Travel",
  officialTagline: "Travel with confidence",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  email: "legendtravelagence@gmail.com",
  phones: [
    { label: "LT1", display: "06 58 94 12 28", international: "+212 6 58 94 12 28", tel: "+212658941228" },
    { label: "LT2", display: "06 44 35 16 07", international: "+212 6 44 35 16 07", tel: "+212644351607" },
  ],
  /** Digits only, international format, e.g. 212658941228. Configure in .env. */
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "") || null,
  city: { en: "Rabat, Morocco", fr: "Rabat, Maroc", ar: "الرباط، المغرب" } satisfies Localized,
  address: null as Localized | null,
  socials: {
    instagram: { url: "https://www.instagram.com/legend.travel/", handle: "@legend.travel" },
    facebook: { url: "https://www.facebook.com/legendtravel.lt/", handle: "legendtravel.lt" },
  },
  /** Public follower count shown on Instagram on the date above. Update or remove when stale. */
  instagramFollowers: "43K",
  logo: { src: "/images/agency/logo.jpg", width: 720, height: 720 },
} as const;

/** Story highlights currently pinned on the agency's Instagram profile. */
export const instagramHighlights = [
  "Merzouga",
  "Agafay",
  "Tour du Nord",
  "Nord",
  "Al Hoceima",
  "Chefchaouen",
  "Amsefrane",
  "Fahs Lmhar",
  "Feedback",
] as const;
