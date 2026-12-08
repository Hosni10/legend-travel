import { getLocale, getTranslations } from "next-intl/server";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { Reveal } from "@/components/motion/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { AppLocale } from "@/i18n/routing";
import { getDestinations } from "@/lib/content";
import { toDestinationCard } from "@/lib/view-models";

// Three editorial rows (4·4·4 / 7·5 / 4·4·4) whose aspect ratios keep each row level.
const LAYOUT = [
  { span: "lg:col-span-4", aspect: "aspect-[4/5]" },
  { span: "lg:col-span-4", aspect: "aspect-[4/5]" },
  { span: "lg:col-span-4", aspect: "aspect-[4/5]" },
  { span: "lg:col-span-7", aspect: "aspect-[4/5] lg:aspect-[7/5]", sizes: "(min-width: 1024px) 58vw, 50vw" },
  { span: "lg:col-span-5", aspect: "aspect-[4/5] lg:aspect-square" },
  { span: "lg:col-span-4", aspect: "aspect-[4/5]" },
  { span: "lg:col-span-4", aspect: "aspect-[4/5]" },
  { span: "lg:col-span-4", aspect: "aspect-[4/5]" },
];

export async function FeaturedDestinations() {
  const locale = (await getLocale()) as AppLocale;
  const t = await getTranslations("home.destinations");
  const featured = (await getDestinations()).filter((d) => d.featured).slice(0, LAYOUT.length);

  return (
    <section className="container-editorial py-24 md:py-32" aria-labelledby="featured-destinations">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading index="01" eyebrow={t("eyebrow")} title={<span id="featured-destinations">{t("title")}</span>} intro={t("intro")} />
        <LinkButton href="/destinations" variant="outline" className="self-start md:self-end">
          {t("cta")}
        </LinkButton>
      </div>

      <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
        {featured.map((d, i) => {
          const slot = LAYOUT[i];
          return (
            <Reveal as="li" key={d.slug} delay={(i % 3) * 0.08} className={slot.span}>
              <DestinationCard
                destination={toDestinationCard(d, locale)}
                index={i + 1}
                aspect={slot.aspect}
                sizes={slot.sizes}
              />
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
