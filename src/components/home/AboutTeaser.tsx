import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { StarDivider } from "@/components/ui/Ornaments";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";
import type { AppLocale } from "@/i18n/routing";

export async function AboutTeaser() {
  const locale = (await getLocale()) as AppLocale;
  const t = await getTranslations("home.about");

  const stats = [
    { value: site.instagramFollowers, label: t("statCommunity") },
    { value: locale === "ar" ? "الرباط" : "Rabat", label: t("statBase") },
    { value: "5", label: t("statAllIn") },
  ];

  return (
    <section className="bg-cream py-24 md:py-32" aria-labelledby="about-teaser">
      <div className="container-editorial grid items-center gap-14 lg:grid-cols-12">
        <Reveal className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden arch [--arch-y:40%]">
            <Image
              src="/images/about/rabat-oudayas.jpg"
              alt={t("imageCaption")}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-4 text-xs text-ink-soft">{t("imageCaption")}</p>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading index="05" eyebrow={t("eyebrow")} title={<span id="about-teaser">{t("title")}</span>} />
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{t("text")}</p>
          <StarDivider className="my-10 text-terracotta" />
          <dl className="grid grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-sm leading-snug text-ink-soft">{s.label}</dt>
                <dd className="font-display text-4xl text-charcoal md:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
          <LinkButton href="/about" variant="outline" className="mt-12">
            {t("cta")}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
