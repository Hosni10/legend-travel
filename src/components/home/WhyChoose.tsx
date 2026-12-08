import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/Reveal";
import { ZelligePattern } from "@/components/ui/Ornaments";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reasons } from "@/content/about";
import type { AppLocale } from "@/i18n/routing";
import { t as tl } from "@/lib/i18n";

export async function WhyChoose() {
  const locale = (await getLocale()) as AppLocale;
  const t = await getTranslations("home.why");

  return (
    <section className="relative overflow-hidden bg-atlas py-24 text-cream md:py-32" aria-labelledby="why-us">
      <ZelligePattern className="text-sand" opacity={0.09} />
      <div className="container-editorial relative grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              index="03"
              tone="light"
              eyebrow={t("eyebrow")}
              title={<span id="why-us">{t("title")}</span>}
              intro={t("intro")}
            />
          </div>
        </div>
        <ol className="lg:col-span-7">
          {reasons.map((reason, i) => (
            <Reveal as="li" key={reason.key} delay={i * 0.05} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-cream/15 py-8 last:border-b md:grid-cols-[5rem_1fr]">
              <span className="font-display text-3xl text-beige md:text-4xl">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-2xl md:text-3xl">{tl(reason.title, locale)}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-cream/75">{tl(reason.text, locale)}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
