import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { TripCard } from "@/components/cards/TripCard";
import { FinalCta } from "@/components/home/FinalCta";
import { Reveal } from "@/components/motion/Reveal";
import { breadcrumbJsonLd, destinationJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ExternalButton, LinkButton } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { NotFoundPage } from "@/components/NotFoundPage";
import { PageHero, PageHeroSkeleton } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { imageCredits } from "@/content/images";
import type { AppLocale } from "@/i18n/routing";
import { getDestination, getDestinations, getTripsForDestination } from "@/lib/content";
import { t as localize } from "@/lib/i18n";
import { buildMetadata, localizedUrl } from "@/lib/seo";
import { toDestinationCard, toImage, toTripCard } from "@/lib/view-models";
import { whatsappHref } from "@/lib/whatsapp";

type Props = PageProps<"/[locale]/destinations/[slug]">;

export async function generateStaticParams() {
  return (await getDestinations()).map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: l, slug } = await params;
  const locale = l as AppLocale;
  const destination = await getDestination(slug);
  if (!destination) return {};
  const t = await getTranslations({ locale, namespace: "metadata" });
  const name = localize(destination.name, locale);
  return buildMetadata({
    locale,
    path: `/destinations/${slug}`,
    title: name,
    description: t("destinationDetail", { name }),
    image: toImage(destination.image, locale),
  });
}

export default function DestinationPage({ params }: Props) {
  return (
    <Suspense fallback={<PageHeroSkeleton />}>
      <DestinationContent params={params} />
    </Suspense>
  );
}

async function DestinationContent({ params }: Pick<Props, "params">) {
  const { locale: l, slug } = await params;
  const locale = l as AppLocale;
  const destination = await getDestination(slug);
  if (!destination) return <NotFoundPage />;

  const t = await getTranslations({ locale });
  const [destinations, trips] = await Promise.all([getDestinations(), getTripsForDestination(slug)]);
  const name = localize(destination.name, locale);
  const credit = imageCredits[destination.image.src];
  const whatsapp = whatsappHref(t("destinationDetail.whatsappMessage", { name }));
  const more = destinations
    .filter((d) => d.slug !== slug)
    .sort((a, b) => Number(b.region === destination.region) - Number(a.region === destination.region) || a.order - b.order)
    .slice(0, 3);

  return (
    <>
      <JsonLd data={destinationJsonLd(destination, locale)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t("nav.home"), url: localizedUrl(locale, "") },
          { name: t("nav.destinations"), url: localizedUrl(locale, "/destinations") },
          { name, url: localizedUrl(locale, `/destinations/${slug}`) },
        ])}
      />

      <PageHero
        variant="photo"
        image={toImage(destination.image, locale)}
        eyebrow={localize(destination.location, locale)}
        title={name}
        intro={localize(destination.tagline, locale)}
        caption={credit ? `${t("common.photoCredit")}: ${credit.author} · ${credit.license}` : undefined}
        breadcrumbs={
          <Breadcrumbs
            label={t("nav.breadcrumb")}
            items={[
              { label: t("nav.home"), href: "/" },
              { label: t("destinationDetail.breadcrumb"), href: "/destinations" },
              { label: name },
            ]}
          />
        }
      />

      <section className="bg-cream py-24 md:py-32">
        <div className="container-editorial grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-terracotta">{t("destinationDetail.about", { name })}</p>
            <p className="mt-8 font-display text-[1.75rem] leading-snug text-charcoal md:text-[2.1rem]">
              {localize(destination.description, locale)}
            </p>
          </Reveal>

          <Reveal as="aside" delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <dl className="grid grid-cols-2 gap-6 border-y border-charcoal/15 py-6 text-sm">
              <div>
                <dt className="eyebrow text-ink-soft">{t("destinationDetail.location")}</dt>
                <dd className="mt-2 text-charcoal">{localize(destination.location, locale)}</dd>
              </div>
              <div>
                <dt className="eyebrow text-ink-soft">{t("destinationDetail.region")}</dt>
                <dd className="mt-2 text-charcoal">{t(`regions.${destination.region}`)}</dd>
              </div>
            </dl>
            <h2 className="eyebrow mt-10 text-terracotta">{t("destinationDetail.highlights")}</h2>
            <ol className="mt-4">
              {localize(destination.highlights, locale).map((h, i) => (
                <li key={h} className="flex gap-5 border-b border-charcoal/10 py-4">
                  <span className="font-display text-lg text-terracotta">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-charcoal">{h}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand py-24 md:py-32" aria-labelledby="destination-trips">
        <div className="container-editorial">
          <SectionHeading
            eyebrow={t("nav.trips")}
            title={<span id="destination-trips">{t("destinationDetail.relatedTrips", { name })}</span>}
          />
          {trips.length > 0 ? (
            <ul className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
              {trips.map((trip, i) => (
                <Reveal as="li" key={trip.slug} delay={i * 0.1}>
                  <TripCard trip={toTripCard(trip, locale, t, destinations)} ctaLabel={t("common.viewDetails")} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <div className="mt-10 flex max-w-2xl flex-col items-start gap-8">
              <p className="text-lg leading-relaxed text-ink-soft">{t("destinationDetail.noTrips", { name })}</p>
              {whatsapp ? (
                <ExternalButton href={whatsapp} variant="whatsapp">
                  <WhatsAppIcon className="size-4.5" />
                  {t("destinationDetail.askWhatsapp", { name })}
                </ExternalButton>
              ) : (
                <LinkButton href="/contact">{t("common.contactUs")}</LinkButton>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32" aria-labelledby="more-destinations">
        <div className="container-editorial">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="more-destinations" className="text-display-md">
              {t("destinationDetail.more")}
            </h2>
            <LinkButton href="/destinations" variant="outline">
              {t("common.viewAll")}
            </LinkButton>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {more.map((d, i) => (
              <Reveal as="li" key={d.slug} delay={i * 0.08} className={i === 2 ? "sm:hidden lg:block" : ""}>
                <DestinationCard destination={toDestinationCard(d, locale)} aspect="aspect-[4/3]" />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta message={t("destinationDetail.whatsappMessage", { name })} />
    </>
  );
}
