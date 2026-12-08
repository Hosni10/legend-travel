import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { DestinationCardData } from "@/lib/view-models";

interface DestinationCardProps {
  destination: DestinationCardData;
  index?: number;
  aspect?: string;
  sizes?: string;
  className?: string;
}

/** Editorial image card: photo with the name set over a soft bottom gradient. */
export function DestinationCard({
  destination,
  index,
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className = "",
}: DestinationCardProps) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className={`group relative block overflow-hidden bg-charcoal text-cream ${aspect} ${className}`}
    >
      <Image
        src={destination.image.src}
        alt={destination.image.alt}
        fill
        sizes={sizes}
        className="object-cover opacity-90 transition-[transform,opacity] duration-[1.4s] ease-soft group-hover:scale-[1.05] group-hover:opacity-100"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent" aria-hidden="true" />
      <span className="absolute inset-x-0 bottom-0 flex flex-col p-6 md:p-7">
        {index !== undefined && (
          <span className="font-display text-base text-beige">{String(index).padStart(2, "0")}</span>
        )}
        <span className="mt-1 font-display text-3xl leading-tight md:text-[2.1rem]">{destination.name}</span>
        <span className="mt-2 max-w-xs text-sm text-cream/75 transition-[opacity,transform] duration-500 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
          {destination.tagline}
        </span>
      </span>
    </Link>
  );
}
