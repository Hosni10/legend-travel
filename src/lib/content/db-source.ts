import "server-only";
import type { Destination, Testimonial, Trip } from "@/content/types";
import { getPrisma } from "@/lib/db";
import { DestinationSchema, TestimonialSchema, TripSchema } from "@/lib/validation/content";
import type { ContentSource } from "./source";

type TripRow = Awaited<ReturnType<ReturnType<typeof getPrisma>["trip"]["findMany"]>>[number];

export function tripFromRow(row: TripRow): Trip {
  return TripSchema.parse({
    ...row,
    price: row.priceAmount
      ? { amount: row.priceAmount, currency: "MAD", note: row.priceNote ?? undefined }
      : undefined,
    source:
      row.sourceUrl && row.sourceLabel
        ? { label: row.sourceLabel, url: row.sourceUrl, publishedAt: row.sourceDate?.toISOString().slice(0, 10) ?? "" }
        : undefined,
  }) as Trip;
}

export const dbSource: ContentSource = {
  async destinations() {
    const rows = await getPrisma().destination.findMany({ where: { published: true }, orderBy: { order: "asc" } });
    return rows.map((row) => DestinationSchema.parse(row) as Destination);
  },
  async trips() {
    const rows = await getPrisma().trip.findMany({ where: { published: true }, orderBy: { order: "asc" } });
    return rows.map(tripFromRow);
  },
  async testimonials() {
    const rows = await getPrisma().testimonial.findMany({
      where: { published: true, verified: true },
      orderBy: { createdAt: "desc" },
    });
    return rows.map(
      (row) =>
        TestimonialSchema.parse({
          ...row,
          tripSlug: row.tripSlug ?? undefined,
          sourceUrl: row.sourceUrl ?? undefined,
          createdAt: row.createdAt.toISOString(),
        }) as Testimonial,
    );
  },
};
