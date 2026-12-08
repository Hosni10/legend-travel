import { getTranslations } from "next-intl/server";
import { site } from "@/content/site";
import type { Destination, Trip } from "@/content/types";
import type { AppLocale } from "@/i18n/routing";
import { t } from "@/lib/i18n";
import { localizedUrl } from "@/lib/seo";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export async function organizationJsonLd(locale: AppLocale) {
  const m = await getTranslations({ locale, namespace: "metadata" });
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${site.url}/#organization`,
    name: site.name,
    slogan: site.officialTagline,
    description: m("defaultDescription"),
    url: localizedUrl(locale, ""),
    logo: `${site.url}${site.logo.src}`,
    image: `${site.url}/images/hero/merzouga-dunes.jpg`,
    email: site.email,
    telephone: site.phones[0].tel,
    areaServed: { "@type": "Country", name: "Morocco" },
    address: { "@type": "PostalAddress", addressLocality: "Rabat", addressCountry: "MA" },
    sameAs: [site.socials.instagram.url, site.socials.facebook.url],
  };
}

export function destinationJsonLd(d: Destination, locale: AppLocale) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: t(d.name, locale),
    description: t(d.description, locale),
    url: localizedUrl(locale, `/destinations/${d.slug}`),
    image: `${site.url}${d.image.src}`,
    containedInPlace: { "@type": "Country", name: "Morocco" },
    touristType: t(d.highlights, locale),
  };
}

export function tripJsonLd(trip: Trip, locale: AppLocale) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: t(trip.title, locale),
    description: t(trip.summary, locale),
    url: localizedUrl(locale, `/trips/${trip.slug}`),
    image: `${site.url}${trip.coverImage.src}`,
    provider: { "@id": `${site.url}/#organization` },
    ...(trip.price && {
      offers: {
        "@type": "Offer",
        price: trip.price.amount,
        priceCurrency: trip.price.currency,
        url: localizedUrl(locale, `/trips/${trip.slug}`),
      },
    }),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: item.url })),
  };
}
