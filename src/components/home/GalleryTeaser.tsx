import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { agencyMoments, landscapes } from "@/content/gallery";
import type { AppLocale } from "@/i18n/routing";
import { t as tl } from "@/lib/i18n";

export async function GalleryTeaser() {
  const locale = (await getLocale()) as AppLocale;
  const t = await getTranslations("home.gallery");

  const tiles = [
    { item: landscapes[0], className: "col-span-2 row-span-2 lg:col-span-6 lg:row-span-4", sizes: "(min-width: 1024px) 50vw, 100vw" },
    { item: agencyMoments[0], className: "row-span-2 lg:col-span-3 lg:row-span-4", sizes: "(min-width: 1024px) 25vw, 50vw" },
    { item: landscapes[1], className: "lg:col-span-3 lg:row-span-2", sizes: "(min-width: 1024px) 25vw, 50vw" },
    { item: agencyMoments[2], className: "lg:col-span-3 lg:row-span-2", sizes: "(min-width: 1024px) 25vw, 50vw" },
  ];

  return (
    <section className="bg-charcoal py-24 text-cream md:py-32" aria-labelledby="gallery-teaser">
      <div className="container-editorial">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading index="06" tone="light" eyebrow={t("eyebrow")} title={<span id="gallery-teaser">{t("title")}</span>} />
          <LinkButton href="/gallery" variant="outline-light" className="self-start md:self-end">
            {t("cta")}
          </LinkButton>
        </div>
        <div className="mt-14 grid auto-rows-[9.5rem] grid-cols-2 gap-3 md:auto-rows-[11rem] lg:grid-cols-12 lg:gap-4">
          {tiles.map(({ item, className, sizes }, i) => (
            <Reveal key={item.image.src} delay={i * 0.08} className={`group relative overflow-hidden bg-cream/5 ${className}`}>
              <Image
                src={item.image.src}
                alt={tl(item.image.alt, locale)}
                fill
                sizes={sizes}
                className="object-cover transition-transform duration-[1.4s] ease-soft group-hover:scale-[1.04]"
              />
              <span className="absolute start-3 bottom-3 bg-charcoal/70 px-2.5 py-1 text-[0.7rem] tracking-wide backdrop-blur-sm">
                {tl(item.caption, locale)}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
