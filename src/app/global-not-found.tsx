import type { Metadata } from "next";
import { buttonClass } from "@/components/ui/Button";
import { NotFoundContent } from "@/components/NotFoundContent";
import { site } from "@/content/site";
import { getDirection, routing } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";
import en from "../../messages/en.json";
import "./globals.css";

export const metadata: Metadata = {
  title: `${en.notFound.title} · ${site.name}`,
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  const locale = routing.defaultLocale;

  return (
    <html lang={locale} dir={getDirection(locale)} className={fontVariables}>
      <body className="bg-cream font-sans text-charcoal antialiased">
        <NotFoundContent
          copy={en.notFound}
          standalone
          homeHref={`/${locale}`}
          homeLinkLabel={en.nav.homeLink}
          actions={
            <>
              <a href={`/${locale}`} className={buttonClass()}>
                {en.notFound.home}
              </a>
              <a href={`/${locale}/trips`} className={buttonClass("outline-light")}>
                {en.notFound.trips}
              </a>
            </>
          }
        />
      </body>
    </html>
  );
}