"use client";

import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";

const LINKS = [
  { href: "/destinations", key: "destinations" },
  { href: "/trips", key: "trips" },
  { href: "/about", key: "about" },
  { href: "/gallery", key: "gallery" },
  { href: "/contact", key: "contact" },
] as const;

export function Navbar({ whatsappHref }: { whatsappHref: string | null }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const solid = scrolled && !menuOpen;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,box-shadow,padding] duration-500 ease-soft ${
        solid
          ? "bg-cream/95 py-3 text-charcoal shadow-[0_1px_0_rgba(36,35,31,0.08)] backdrop-blur-md"
          : "bg-gradient-to-b from-charcoal/45 to-transparent py-5 text-cream"
      }`}
    >
      <div className="container-editorial flex items-center justify-between gap-6">
        <Link href="/" aria-label={t("homeLink")} className="relative z-10">
          <Logo />
        </Link>

        <nav aria-label={t("primary")} className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {LINKS.map(({ href, key }) => (
              <li key={key}>
                <Link
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className="group relative py-2 text-[0.78rem] font-medium tracking-[0.14em] uppercase [html[lang=ar]_&]:text-[0.95rem] [html[lang=ar]_&]:tracking-normal"
                >
                  {t(key)}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px bg-current ltr:origin-left rtl:origin-right transition-transform duration-500 ease-soft ${
                      isActive(href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative z-10 flex items-center gap-4 sm:gap-6">
          <LanguageSwitcher />
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden items-center gap-2 border px-4 py-2.5 text-[0.7rem] font-semibold tracking-[0.18em] uppercase transition-colors duration-300 sm:inline-flex [html[lang=ar]_&]:text-sm [html[lang=ar]_&]:tracking-normal ${
                solid ? "border-atlas bg-atlas text-cream hover:bg-atlas-deep" : "border-cream/50 hover:bg-cream hover:text-charcoal"
              }`}
            >
              <WhatsAppIcon className="size-4" />
              {t("whatsapp")}
            </a>
          )}
          <button
            type="button"
            className="-me-2 p-2 lg:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id="mobile-menu"
            className="fixed inset-0 bg-charcoal text-cream lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav aria-label={t("primary")} className="container-editorial flex h-full flex-col justify-center pt-20 pb-10">
              <ul className="space-y-2">
                {[{ href: "/", key: "home" } as const, ...LINKS].map(({ href, key }, i) => (
                  <m.li
                    key={key}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.5 }}
                  >
                    <Link
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={pathname === href ? "page" : undefined}
                      className="font-display text-5xl leading-tight transition-colors hover:text-beige"
                    >
                      {t(key)}
                    </Link>
                  </m.li>
                ))}
              </ul>
              <div className="mt-auto space-y-6 border-t border-cream/15 pt-8">
                <LanguageSwitcher variant="inline" />
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-atlas px-6 py-4 text-sm font-semibold"
                  >
                    <WhatsAppIcon className="size-5" />
                    {t("whatsapp")}
                  </a>
                )}
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
