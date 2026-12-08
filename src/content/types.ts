import type { AppLocale } from "@/i18n/routing";

export type Localized<T = string> = Record<AppLocale, T>;

export interface ImageAsset {
  src: string;
  alt: Localized;
  width: number;
  height: number;
}

export const REGIONS = ["north", "imperial", "atlantic", "atlas", "desert"] as const;
export type Region = (typeof REGIONS)[number];

export const EXPERIENCE_TYPES = [
  "mountain",
  "hiking",
  "snow",
  "nature",
  "desert",
  "coastal",
  "cultural",
  "historical",
  "food",
] as const;
export type ExperienceType = (typeof EXPERIENCE_TYPES)[number];

export const TRAVEL_CATEGORIES = ["weekend", "group", "private", "day-trip"] as const;
export type TravelCategory = (typeof TRAVEL_CATEGORIES)[number];

export interface Destination {
  slug: string;
  name: Localized;
  region: Region;
  location: Localized;
  tagline: Localized;
  description: Localized;
  highlights: Localized<string[]>;
  image: ImageAsset;
  featured: boolean;
  order: number;
}

export interface ItineraryDay {
  title: Localized;
  description: Localized;
}

export interface TripPrice {
  amount: number;
  currency: "MAD";
  note?: Localized;
}

/** Where a fact was published by the agency, so every package stays traceable. */
export interface ContentSource {
  label: string;
  url: string;
  publishedAt: string;
}

export interface Trip {
  slug: string;
  title: Localized;
  destinationSlug: string;
  area: Localized;
  summary: Localized;
  overview: Localized;
  nights: number;
  price?: TripPrice;
  experiences: ExperienceType[];
  categories: TravelCategory[];
  coverImage: ImageAsset;
  gallery: ImageAsset[];
  highlights: Localized<string[]>;
  itinerary: ItineraryDay[];
  included: Localized<string[]>;
  excluded: Localized<string[]>;
  practicalInfo: Localized<string[]>;
  featured: boolean;
  order: number;
  source?: ContentSource;
}

export interface Testimonial {
  id: string;
  author: string;
  quote: string;
  locale: AppLocale;
  tripSlug?: string;
  sourceUrl?: string;
  createdAt: string;
}

export interface Experience {
  key: string;
  title: Localized;
  description: Localized;
  image: ImageAsset;
  destinationSlugs: string[];
}

export interface GalleryItem {
  image: ImageAsset;
  caption: Localized;
  kind: "destination" | "agency";
  href?: string;
}
