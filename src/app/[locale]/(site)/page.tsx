import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { Experiences } from "@/components/home/Experiences";
import { FeaturedDestinations } from "@/components/home/FeaturedDestinations";
import { FeaturedTrips } from "@/components/home/FeaturedTrips";
import { FinalCta } from "@/components/home/FinalCta";
import { GalleryTeaser } from "@/components/home/GalleryTeaser";
import { Hero } from "@/components/home/Hero";
import { InstagramSection } from "@/components/home/InstagramSection";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyChoose } from "@/components/home/WhyChoose";
import { JsonLd, organizationJsonLd } from "@/components/seo/JsonLd";
import type { AppLocale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "metadata.home" });
  return { ...buildMetadata({ locale, path: "", title: t("title"), description: t("description") }), title: { absolute: t("title") } };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as AppLocale;
  return (
    <>
      <JsonLd data={await organizationJsonLd(locale)} />
      <Hero />
      <FeaturedDestinations />
      <FeaturedTrips />
      <WhyChoose />
      <Experiences />
      <AboutTeaser />
      <GalleryTeaser />
      <Testimonials />
      <InstagramSection />
      <FinalCta />
    </>
  );
}
