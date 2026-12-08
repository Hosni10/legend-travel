import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { FinalCta } from "@/components/home/FinalCta";
import { TripExplorer } from "@/components/trips/TripExplorer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { pageImages } from "@/content/pages";
import type { AppLocale } from "@/i18n/routing";
import { getDestinations, getTrips } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { toImage, toTripCard } from "@/lib/view-models";
import { whatsappHref } from "@/lib/whatsapp";

export async function generateMetadata({ params }: PageProps<"/[locale]/trips">): Promise<Metadata> {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "metadata.trips" });
  return buildMetadata({ locale, path: "/trips", title: t("title"), description: t("description") });
}

export default async function TripsPage({ params }: PageProps<"/[locale]/trips">) {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale });
  const [trips, destinations] = await Promise.all([getTrips(), getDestinations()]);

  return (
    <>
      <PageHero
        eyebrow={t("tripsPage.eyebrow")}
        title={t("tripsPage.title")}
        intro={t("tripsPage.intro")}
        image={toImage(pageImages.trips, locale)}
        breadcrumbs={
          <div className="mb-8">
            <Breadcrumbs label={t("nav.breadcrumb")} items={[{ label: t("nav.home"), href: "/" }, { label: t("nav.trips") }]} />
          </div>
        }
      />
      <section className="bg-cream pt-16 pb-28 lg:pt-24 lg:pb-36">
        <div className="container-editorial">
          <TripExplorer
            trips={trips.map((trip) => toTripCard(trip, locale, t, destinations))}
            whatsappHref={whatsappHref(t("whatsapp.general"))}
          />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
