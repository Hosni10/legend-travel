import { getTranslations } from "next-intl/server";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { whatsappHref } from "@/lib/whatsapp";

export default async function SiteLayout({ children }: LayoutProps<"/[locale]">) {
  const t = await getTranslations();
  return (
    <>
      <a
        href="#content"
        className="sr-only z-50 bg-terracotta px-4 py-3 text-cream focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t("nav.skipToContent")}
      </a>
      <Navbar whatsappHref={whatsappHref(t("whatsapp.general"))} />
      <main id="content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
