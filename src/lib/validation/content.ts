import { z } from "zod";
import { EXPERIENCE_TYPES, REGIONS, TRAVEL_CATEGORIES } from "@/content/types";

export const localized = <T extends z.ZodType>(inner: T) => z.object({ en: inner, fr: inner, ar: inner });

export const LocalizedText = localized(z.string().trim().min(1).max(4000));
export const LocalizedList = localized(z.array(z.string().trim().min(1).max(500)).max(30));
const OptionalLocalizedList = localized(z.array(z.string().trim().min(1).max(500)).max(30));

const imagePath = z
  .string()
  .trim()
  .refine((v) => v.startsWith("/images/") || /^https:\/\/[^\s]+$/.test(v), "Use /images/... or an https URL");

export const ImageSchema = z.object({
  src: imagePath,
  alt: LocalizedText,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const slug = z
  .string()
  .trim()
  .min(2)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Lowercase letters, numbers and dashes only");

export const DestinationSchema = z.object({
  slug,
  order: z.number().int(),
  featured: z.boolean(),
  region: z.enum(REGIONS),
  name: LocalizedText,
  location: LocalizedText,
  tagline: LocalizedText,
  description: LocalizedText,
  highlights: LocalizedList,
  image: ImageSchema,
});

export const TripSchema = z.object({
  slug,
  order: z.number().int(),
  featured: z.boolean(),
  destinationSlug: slug,
  title: LocalizedText,
  area: LocalizedText,
  summary: LocalizedText,
  overview: LocalizedText,
  nights: z.number().int().min(0).max(60),
  price: z
    .object({ amount: z.number().int().positive(), currency: z.literal("MAD"), note: LocalizedText.optional() })
    .optional(),
  experiences: z.array(z.enum(EXPERIENCE_TYPES)),
  categories: z.array(z.enum(TRAVEL_CATEGORIES)),
  coverImage: ImageSchema,
  gallery: z.array(ImageSchema).max(30),
  highlights: LocalizedList,
  itinerary: z.array(z.object({ title: LocalizedText, description: LocalizedText })).max(30),
  included: OptionalLocalizedList,
  excluded: OptionalLocalizedList,
  practicalInfo: OptionalLocalizedList,
  source: z.object({ label: z.string(), url: z.url(), publishedAt: z.string() }).optional(),
});

export const TestimonialSchema = z.object({
  id: z.string(),
  author: z.string().trim().min(1).max(120),
  quote: z.string().trim().min(1).max(2000),
  locale: z.enum(["en", "fr", "ar"]),
  tripSlug: slug.optional(),
  sourceUrl: z.url().optional(),
  createdAt: z.string(),
});
