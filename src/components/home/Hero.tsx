import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { LinkButton } from "@/components/ui/Button";

export async function Hero() {
  const t = await getTranslations("home.hero");
  const c = await getTranslations("common");
  const words = t("title").split(" ");

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal text-cream">
      <Image
        src="/images/hero/merzouga-dunes.jpg"
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="animate-settle object-cover object-[50%_60%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-charcoal/20" aria-hidden="true" />

      <div className="container-editorial relative pt-40 pb-16 md:pb-20">
        <p className="eyebrow animate-rise text-sand [animation-delay:150ms]">{t("eyebrow")}</p>
        <h1 className="mt-6 max-w-5xl text-display-xl">
          {words.map((word, i) => (
            <span key={i} className="inline-block animate-rise" style={{ animationDelay: `${250 + i * 70}ms` }}>
              {word}
              {i < words.length - 1 && "\u00a0"}
            </span>
          ))}
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
          <p className="max-w-lg animate-rise text-base leading-relaxed text-cream/85 [animation-delay:700ms] md:col-span-6 md:text-lg">
            {t("description")}
          </p>
          <div className="flex animate-rise flex-wrap gap-4 [animation-delay:850ms] md:col-span-6 md:justify-end">
            <LinkButton href="/trips">{c("exploreTrips")}</LinkButton>
            <LinkButton href="/contact" variant="outline-light">
              {c("contactUs")}
            </LinkButton>
          </div>
        </div>
        <div className="mt-16 flex animate-fade items-center justify-between border-t border-cream/20 pt-5 text-xs text-cream/60 [animation-delay:1.1s]">
          <span className="flex items-center gap-2">
            <ArrowDown className="size-3.5" aria-hidden="true" />
            {t("scroll")}
          </span>
          <span>{t("caption")}</span>
        </div>
      </div>
    </section>
  );
}
