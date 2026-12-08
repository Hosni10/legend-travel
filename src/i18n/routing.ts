import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr", "ar"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type AppLocale = (typeof routing.locales)[number];

export const rtlLocales: readonly AppLocale[] = ["ar"];

export function getDirection(locale: AppLocale): "rtl" | "ltr" {
  return rtlLocales.includes(locale) ? "rtl" : "ltr";
}

/** BCP 47 tags used for Open Graph and hreflang. */
export const localeTags: Record<AppLocale, string> = {
  en: "en_US",
  fr: "fr_FR",
  ar: "ar_MA",
};
