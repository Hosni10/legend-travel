import { getLocale, getTranslations } from "next-intl/server";
import { TripCard } from "@/components/cards/TripCard";
import { Reveal } from "@/components/motion/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { AppLocale } from "@/i18n/routing";
import { getDestinations, getTrips } from "@/lib/content";
import { toTripCard } from "@/lib/view-models";

export async function FeaturedTrips() {
  const locale = (await getLocale()) as AppLocale;
  const t = await getTranslations();
  const [trips, destinations] = await Promise.all([getTrips(), getDestinations()]);
  const featured = trips.filter((trip) => trip.featured).slice(0, 3);

  return (
    <section className="bg-sand py-24 md:py-32" aria-labelledby="featured-trips">
      <div className="container-editorial">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            index="02"
            eyebrow={t("home.trips.eyebrow")}
            title={<span id="featured-trips">{t("home.trips.title")}</span>}
            intro={t("home.trips.intro")}
          />
          <div className="lg:col-span-5 lg:text-end">
            <LinkButton href="/trips" variant="outline">
              {t("home.trips.cta")}
            </LinkButton>
          </div>
        </div>

        {featured.length === 0 ? (
          <p className="mt-14 max-w-xl text-ink-soft">{t("home.trips.empty")}</p>
        ) : (
          <ul className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((trip, i) => (
              <Reveal as="li" key={trip.slug} delay={i * 0.1}>
                <TripCard trip={toTripCard(trip, locale, t, destinations)} ctaLabel={t("common.viewDetails")} />
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
