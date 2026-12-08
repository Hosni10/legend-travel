import { Mail, Phone } from "lucide-react";
import { cacheLife } from "next/cache";
import { getLocale, getTranslations } from "next-intl/server";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { ZelligePattern } from "@/components/ui/Ornaments";
import { site } from "@/content/site";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { getDestinations } from "@/lib/content";
import { t as tl } from "@/lib/i18n";
import { whatsappHref } from "@/lib/whatsapp";
import { LanguageSwitcher } from "./LanguageSwitcher";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return String(new Date().getFullYear());
}

export async function Footer() {
  const locale = (await getLocale()) as AppLocale;
  const t = await getTranslations();
  const destinations = (await getDestinations()).filter((d) => d.featured);
  const wa = whatsappHref(t("whatsapp.general"));
  const year = await currentYear();

  const heading = "eyebrow mb-6 text-beige";
  const link = "text-cream/70 transition-colors hover:text-cream";

  return (
    <footer className="relative overflow-hidden bg-charcoal text-cream">
      <ZelligePattern className="text-beige" opacity={0.07} />
      <div className="container-editorial relative grid gap-14 py-20 md:grid-cols-12 md:gap-8 lg:py-24">
        <div className="md:col-span-4">
          <Link href="/" aria-label={t("nav.homeLink")}>
            <Logo />
          </Link>
          <p className="mt-8 max-w-xs font-display text-3xl leading-tight">{t("footer.tagline")}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">{t("footer.about")}</p>
        </div>

        <nav aria-label={t("footer.explore")} className="md:col-span-2">
          <h2 className={heading}>{t("footer.explore")}</h2>
          <ul className="space-y-3 text-sm">
            {(["destinations", "trips", "about", "gallery", "contact"] as const).map((key) => (
              <li key={key}>
                <Link href={`/${key}`} className={link}>
                  {t(`nav.${key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t("footer.destinations")} className="md:col-span-3">
          <h2 className={heading}>{t("footer.destinations")}</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {destinations.map((d) => (
              <li key={d.slug}>
                <Link href={`/destinations/${d.slug}`} className={link}>
                  {tl(d.name, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className={heading}>{t("footer.contact")}</h2>
          <address className="space-y-3 text-sm not-italic">
            <p className="text-cream/70">{tl(site.city, locale)}</p>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-3 ${link}`}>
                <WhatsAppIcon className="size-4 shrink-0" /> WhatsApp
              </a>
            )}
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className={`flex items-center gap-3 ${link}`}>
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <span dir="ltr">{p.display}</span>
              </a>
            ))}
            <a href={`mailto:${site.email}`} className={`flex items-center gap-3 break-all ${link}`}>
              <Mail className="size-4 shrink-0" aria-hidden="true" /> {site.email}
            </a>
          </address>

          <h2 className={`${heading} mt-10`}>{t("footer.follow")}</h2>
          <div className="flex gap-3">
            <a href={site.socials.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-10 place-items-center border border-cream/20 transition-colors hover:border-cream hover:bg-cream hover:text-charcoal">
              <InstagramIcon className="size-4.5" />
            </a>
            <a href={site.socials.facebook.url} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid size-10 place-items-center border border-cream/20 transition-colors hover:border-cream hover:bg-cream hover:text-charcoal">
              <FacebookIcon className="size-4.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-cream/10">
        <div className="container-editorial flex flex-col gap-5 py-7 text-xs text-cream/50 md:flex-row md:items-center md:justify-between">
          <p>{t("footer.rights", { year })}</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <div className="flex items-center gap-4">
              <span className="sr-only">{t("footer.language")}</span>
              <LanguageSwitcher variant="inline" />
            </div>
            <Link href="/credits" className="hover:text-cream">
              {t("footer.credits")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
