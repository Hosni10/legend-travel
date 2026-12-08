import type { Localized } from "@/content/types";
import type { AppLocale } from "@/i18n/routing";

export function t<T>(value: Localized<T>, locale: AppLocale): T {
  return value[locale] ?? value.en;
}

const numberLocales: Record<AppLocale, string> = { en: "en-US", fr: "fr-FR", ar: "ar-MA" };

export function formatPrice(amount: number, locale: AppLocale): string {
  const n = new Intl.NumberFormat(numberLocales[locale], { maximumFractionDigits: 0 }).format(amount);
  return locale === "ar" ? `${n} درهم` : `${n} MAD`;
}
