import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { DestinationExplorer } from "@/components/destinations/DestinationExplorer";
import { FinalCta } from "@/components/home/FinalCta";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { pageImages } from "@/content/pages";
import { REGIONS } from "@/content/types";
import type { AppLocale } from "@/i18n/routing";
import { getDestinations } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { toDestinationCard, toImage } from "@/lib/view-models";

export async function generateMetadata({ params }: PageProps<"/[locale]/destinations">): Promise<Metadata> {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "metadata.destinations" });
  return buildMetadata({ locale, path: "/destinations", title: t("title"), description: t("description") });
}

export default async function DestinationsPage({ params }: PageProps<"/[locale]/destinations">) {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale });
  const destinations = await getDestinations();
  const regions = REGIONS.filter((r) => destinations.some((d) => d.region === r));

  return (
    <>
      <PageHero
        eyebrow={t("destinationsPage.eyebrow")}
        title={t("destinationsPage.title")}
        intro={t("destinationsPage.intro")}
        image={toImage(pageImages.destinations, locale)}
        breadcrumbs={
          <div className="mb-8">
            <Breadcrumbs label={t("nav.breadcrumb")} items={[{ label: t("nav.home"), href: "/" }, { label: t("nav.destinations") }]} />
          </div>
        }
      />
      <section className="bg-cream pt-16 pb-28 lg:pt-24 lg:pb-36">
        <div className="container-editorial">
          <DestinationExplorer destinations={destinations.map((d) => toDestinationCard(d, locale))} regions={regions} />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
