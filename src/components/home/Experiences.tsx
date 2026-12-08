import { getLocale, getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/content/experiences";
import type { AppLocale } from "@/i18n/routing";
import { getDestinations } from "@/lib/content";
import { t as tl } from "@/lib/i18n";
import { toImage } from "@/lib/view-models";
import { ExperienceIndex, type ExperienceItem } from "./ExperienceIndex";

export async function Experiences() {
  const locale = (await getLocale()) as AppLocale;
  const t = await getTranslations("home.experiences");
  const destinations = await getDestinations();

  const items: ExperienceItem[] = experiences.map((e) => ({
    key: e.key,
    title: tl(e.title, locale),
    description: tl(e.description, locale),
    image: toImage(e.image, locale),
    destinations: e.destinationSlugs.flatMap((slug) => {
      const d = destinations.find((x) => x.slug === slug);
      return d ? [{ slug, name: tl(d.name, locale) }] : [];
    }),
  }));

  return (
    <section className="container-editorial py-24 md:py-32" aria-labelledby="experiences">
      <SectionHeading index="04" eyebrow={t("eyebrow")} title={<span id="experiences">{t("title")}</span>} intro={t("intro")} />
      <div className="mt-16">
        <ExperienceIndex items={items} />
      </div>
    </section>
  );
}
