import type { Destination, Testimonial, Trip } from "@/content/types";

/** A content backend. Both sources return published items sorted by `order`. */
export interface ContentSource {
  destinations(): Promise<Destination[]>;
  trips(): Promise<Trip[]>;
  testimonials(): Promise<Testimonial[]>;
}
