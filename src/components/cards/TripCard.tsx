import { ArrowUpRight, Clock } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { TripCardData } from "@/lib/view-models";

interface TripCardProps {
  trip: TripCardData;
  ctaLabel: string;
  sizes?: string;
  priority?: boolean;
}

export function TripCard({ trip, ctaLabel, sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw", priority }: TripCardProps) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <Image
          src={trip.image.src}
          alt={trip.image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-[1.4s] ease-soft group-hover:scale-[1.04]"
        />
        {trip.priceLabel && (
          <p className="absolute start-0 bottom-0 bg-cream px-4 py-3 font-display text-xl text-charcoal">
            <span dir="ltr">{trip.priceLabel}</span>
          </p>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-6">
        <p className="eyebrow text-terracotta">{trip.area}</p>
        <h3 className="mt-3 text-[1.85rem] leading-tight">
          <Link href={`/trips/${trip.slug}`} className="after:absolute after:inset-0">
            {trip.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-soft">{trip.summary}</p>
        <div className="mt-auto pt-6">
        <div className="flex items-center justify-between border-t border-charcoal/10 pt-4 text-sm">
          <span className="flex items-center gap-2 text-ink-soft">
            <Clock className="size-4" aria-hidden="true" />
            {trip.nightsLabel}
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-charcoal transition-colors group-hover:text-terracotta">
            {ctaLabel}
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
        </div>
      </div>
    </article>
  );
}
