import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/content/site";
import type { AppLocale } from "@/i18n/routing";
import { t as tl } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { whatsappHref } from "@/lib/whatsapp";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "metadata.contact" });
  return buildMetadata({ locale, path: "/contact", title: t("title"), description: t("description") });
}

function DetailCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <li className="flex flex-col border border-charcoal/10 bg-cream p-8">
      <span className="grid size-11 place-items-center bg-sand text-terracotta">{icon}</span>
      <h2 className="mt-6 text-2xl">{title}</h2>
      <div className="mt-3 space-y-2 text-ink-soft">{children}</div>
    </li>
  );
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale });
  const wa = whatsappHref(t("whatsapp.general"));
  const link = "transition-colors hover:text-terracotta";

  return (
    <>
      <PageHero
        eyebrow={t("contact.eyebrow")}
        title={t("contact.title")}
        intro={t("contact.intro")}
        breadcrumbs={
          <div className="mb-8">
            <Breadcrumbs label={t("nav.breadcrumb")} items={[{ label: t("nav.home"), href: "/" }, { label: t("nav.contact") }]} />
          </div>
        }
      />
      <section className="bg-cream pt-16 pb-28 lg:pt-24 lg:pb-36">
        <div className="container-editorial">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {wa && (
              <DetailCard icon={<WhatsAppIcon className="size-5" />} title={t("contact.whatsappTitle")}>
                <p>{t("contact.whatsappText")}</p>
                <a href={wa} target="_blank" rel="noopener noreferrer" className={`inline-block font-semibold text-charcoal ${link}`}>
                  WhatsApp
                </a>
              </DetailCard>
            )}
            <DetailCard icon={<Phone className="size-5" aria-hidden="true" />} title={t("contact.phoneTitle")}>
              {site.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className={`block text-charcoal ${link}`}>
                  <span dir="ltr">{p.display}</span>
                </a>
              ))}
            </DetailCard>
            <DetailCard icon={<Mail className="size-5" aria-hidden="true" />} title={t("contact.emailTitle")}>
              <a href={`mailto:${site.email}`} className={`block break-all text-charcoal ${link}`}>
                {site.email}
              </a>
            </DetailCard>
            <DetailCard icon={<MapPin className="size-5" aria-hidden="true" />} title={t("contact.basedIn")}>
              <p className="text-charcoal">{tl(site.city, locale)}</p>
              <p className="text-sm">{t("contact.hours")}</p>
            </DetailCard>
          </ul>

          <div className="mt-16 flex flex-wrap items-center gap-6 border-t border-charcoal/10 pt-10">
            <h2 className="eyebrow text-terracotta">{t("contact.social")}</h2>
            <a href={site.socials.instagram.url} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 text-charcoal ${link}`}>
              <InstagramIcon className="size-4.5" /> {site.socials.instagram.handle}
            </a>
            <a href={site.socials.facebook.url} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 text-charcoal ${link}`}>
              <FacebookIcon className="size-4.5" /> {site.socials.facebook.handle}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
