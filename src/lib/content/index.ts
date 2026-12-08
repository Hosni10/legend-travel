import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Destination, Testimonial, Trip } from "@/content/types";
import type { ContentSource } from "./source";

export const CONTENT_TAGS = {
  destinations: "content:destinations",
  trips: "content:trips",
  testimonials: "content:testimonials",
} as const;

async function source(): Promise<ContentSource> {
  if (process.env.CONTENT_SOURCE === "database") {
    return (await import("./db-source")).dbSource;
  }
  return (await import("./static-source")).staticSource;
}

export async function getDestinations(): Promise<Destination[]> {
  "use cache";
  cacheTag(CONTENT_TAGS.destinations);
  cacheLife("hours");
  return (await source()).destinations();
}

export async function getDestination(slug: string): Promise<Destination | undefined> {
  return (await getDestinations()).find((d) => d.slug === slug);
}

export async function getTrips(): Promise<Trip[]> {
  "use cache";
  cacheTag(CONTENT_TAGS.trips);
  cacheLife("hours");
  return (await source()).trips();
}

export async function getTrip(slug: string): Promise<Trip | undefined> {
  return (await getTrips()).find((t) => t.slug === slug);
}

export async function getTripsForDestination(slug: string): Promise<Trip[]> {
  return (await getTrips()).filter((t) => t.destinationSlug === slug);
}

export async function getRelatedTrips(trip: Trip, limit = 3): Promise<Trip[]> {
  const others = (await getTrips()).filter((t) => t.slug !== trip.slug);
  const score = (t: Trip) =>
    (t.destinationSlug === trip.destinationSlug ? 2 : 0) +
    t.experiences.filter((e) => trip.experiences.includes(e)).length;
  return others.sort((a, b) => score(b) - score(a)).slice(0, limit);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheTag(CONTENT_TAGS.testimonials);
  cacheLife("hours");
  return (await source()).testimonials();
}
