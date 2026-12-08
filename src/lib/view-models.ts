import type { Destination, ExperienceType, ImageAsset, Region, TravelCategory, Trip } from "@/content/types";
import type { AppLocale } from "@/i18n/routing";
import { formatPrice, t } from "./i18n";

export interface CardImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface TripCardData {
  slug: string;
  title: string;
  area: string;
  summary: string;
  nights: number;
  nightsLabel: string;
  priceLabel: string | null;
  image: CardImage;
  destinationSlug: string;
  destinationName: string;
  experiences: ExperienceType[];
  categories: TravelCategory[];
}

export interface DestinationCardData {
  slug: string;
  name: string;
  tagline: string;
  location: string;
  region: Region;
  searchText: string;
  image: CardImage;
}

type Translate = (key: string, values?: Record<string, string | number>) => string;

export function toImage(image: ImageAsset, locale: AppLocale): CardImage {
  return { src: image.src, alt: t(image.alt, locale), width: image.width, height: image.height };
}

export function nightsLabel(nights: number, translate: Translate): string {
  return translate("common.nights", { count: nights, n: String(nights) });
}

export function toTripCard(trip: Trip, locale: AppLocale, translate: Translate, destinations: Destination[]): TripCardData {
  const destination = destinations.find((d) => d.slug === trip.destinationSlug);
  return {
    slug: trip.slug,
    title: t(trip.title, locale),
    area: t(trip.area, locale),
    summary: t(trip.summary, locale),
    nights: trip.nights,
    nightsLabel: nightsLabel(trip.nights, translate),
    priceLabel: trip.price ? formatPrice(trip.price.amount, locale) : null,
    image: toImage(trip.coverImage, locale),
    destinationSlug: trip.destinationSlug,
    destinationName: destination ? t(destination.name, locale) : trip.destinationSlug,
    experiences: trip.experiences,
    categories: trip.categories,
  };
}

export function toDestinationCard(d: Destination, locale: AppLocale): DestinationCardData {
  const name = t(d.name, locale);
  return {
    slug: d.slug,
    name,
    tagline: t(d.tagline, locale),
    location: t(d.location, locale),
    region: d.region,
    // Search matches every language, so "Fès", "Fes" and "فاس" all work.
    searchText: [d.name.en, d.name.fr, d.name.ar, t(d.location, locale), t(d.tagline, locale), ...t(d.highlights, locale)]
      .join(" ")
      .toLowerCase(),
    image: toImage(d.image, locale),
  };
}
