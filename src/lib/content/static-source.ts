import { destinations } from "@/content/destinations";
import { testimonials } from "@/content/testimonials";
import { trips } from "@/content/trips";
import type { ContentSource } from "./source";

const byOrder = <T extends { order: number }>(items: T[]) => [...items].sort((a, b) => a.order - b.order);

export const staticSource: ContentSource = {
  destinations: async () => byOrder(destinations),
  trips: async () => byOrder(trips),
  testimonials: async () => testimonials,
};
