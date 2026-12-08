import credits from "./image-credits.json";
import type { ImageAsset, Localized } from "./types";

export interface ImageCredit {
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  source: string;
  width: number;
  height: number;
}

export const imageCredits = credits as Record<string, ImageCredit>;

/** Licensed stock photo from /public/images, sized from its credit record. */
export function photo(src: string, alt: Localized): ImageAsset {
  const credit = imageCredits[src];
  if (!credit) throw new Error(`Missing image credit for ${src}`);
  return { src, alt, width: credit.width, height: credit.height };
}

/** Image published by Legend Travel on its own social accounts. */
export function agencyImage(src: string, alt: Localized, width: number, height: number): ImageAsset {
  return { src, alt, width, height };
}
