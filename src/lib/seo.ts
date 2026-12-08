import type { Metadata } from "next";
import { site } from "@/content/site";
import { localeTags, routing, type AppLocale } from "@/i18n/routing";

interface MetaInput {
  locale: AppLocale;
  /** Path after the locale prefix, starting with "/" (or "" for home). */
  path: string;
  title: string;
  description: string;
  image?: { src: string; alt: string; width?: number; height?: number };
  noIndex?: boolean;
}

export function localizedUrl(locale: AppLocale, path: string): string {
  return `${site.url}/${locale}${path}`;
}

export function buildMetadata({ locale, path, title, description, image, noIndex }: MetaInput): Metadata {
  const languages = Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`]));
  const og = image ?? { src: "/images/hero/merzouga-dunes.jpg", alt: title, width: 2000, height: 1311 };

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { ...languages, "x-default": `/${routing.defaultLocale}${path}` },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: `/${locale}${path}`,
      locale: localeTags[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => localeTags[l]),
      images: [{ url: og.src, alt: og.alt, width: og.width, height: og.height }],
    },
    twitter: { card: "summary_large_image", title, description, images: [og.src] },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}
