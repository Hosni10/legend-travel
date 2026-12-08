import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ExternalButton } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { agencyMoments } from "@/content/gallery";
import { instagramHighlights, site } from "@/content/site";
import type { AppLocale } from "@/i18n/routing";
import { getTrips } from "@/lib/content";
import { t as tl } from "@/lib/i18n";
import { getLatestInstagramPosts } from "@/lib/instagram";

export async function InstagramSection() {
  const locale = (await getLocale()) as AppLocale;
  const t = await getTranslations("home.instagram");
  const [live, trips] = await Promise.all([getLatestInstagramPosts(6), getTrips()]);

  // Curated fallback: the agency's own published posters and reel stills.
  const tiles =
    live?.map((p) => ({ key: p.id, href: p.permalink, src: p.image, alt: p.caption || site.socials.instagram.handle })) ??
    [
      ...trips.flatMap((trip) =>
        trip.gallery
          .filter((img) => img.src.startsWith("/images/agency/"))
          .map((img) => ({ key: img.src, href: trip.source?.url ?? site.socials.instagram.url, src: img.src, alt: tl(img.alt, locale) })),
      ),
      ...agencyMoments.slice(0, 3).map((m) => ({
        key: m.image.src,
        href: m.href ?? site.socials.instagram.url,
        src: m.image.src,
        alt: tl(m.image.alt, locale),
      })),
    ].slice(0, 6);

  return (
    <section className="border-t border-charcoal/10 bg-cream py-24 md:py-32" aria-labelledby="instagram">
      <div className="container-editorial grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading index="07" eyebrow={t("eyebrow")} title={<span id="instagram">{t("title")}</span>} intro={t("intro")} />
          <p className="eyebrow mt-10 text-ink-soft">{t("highlights")}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {instagramHighlights.map((name) => (
              <li key={name}>
                <a
                  href={site.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border border-charcoal/15 px-3 py-1.5 text-xs font-medium tracking-wide transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
          <ExternalButton href={site.socials.instagram.url} variant="primary" className="mt-10">
            <InstagramIcon className="size-4" />
            {t("cta", { handle: site.socials.instagram.handle })}
          </ExternalButton>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8">
          {tiles.map((tile) => (
            <li key={tile.key}>
              <a
                href={tile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden bg-sand"
                aria-label={`${tile.alt} — Instagram`}
              >
                <Image
                  src={tile.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.05]"
                />
                <span className="absolute inset-0 grid place-items-center bg-charcoal/0 text-cream opacity-0 transition duration-300 group-hover:bg-charcoal/40 group-hover:opacity-100">
                  <InstagramIcon className="size-7" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
