"use client";

import { Check, ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";

const short: Record<AppLocale, string> = { en: "EN", fr: "FR", ar: "ع" };

export function LanguageSwitcher({ variant = "dropdown" }: { variant?: "dropdown" | "inline" }) {
  const t = useTranslations();
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (variant === "inline") {
    return (
      <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label={t("nav.chooseLanguage")}>
        {routing.locales.map((l) => (
          <li key={l}>
            <Link
              href={pathname}
              locale={l}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? "true" : undefined}
              className={`text-sm transition-colors ${l === locale ? "text-cream" : "text-cream/55 hover:text-cream"}`}
            >
              {t(`languages.${l}`)}
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`${t("nav.language")}: ${t(`languages.${locale}`)}`}
        className="flex items-center gap-1.5 py-2 text-[0.72rem] font-semibold tracking-[0.18em]"
      >
        <span>{short[locale]}</span>
        <ChevronDown className={`size-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <ul
        className={`absolute end-0 top-full z-50 mt-3 min-w-40 border border-charcoal/10 bg-cream py-2 text-charcoal shadow-[0_18px_40px_-20px_rgba(36,35,31,0.45)] transition duration-200 ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        {routing.locales.map((l) => (
          <li key={l}>
            <Link
              href={pathname}
              locale={l}
              hrefLang={l}
              lang={l}
              onClick={() => setOpen(false)}
              aria-current={l === locale ? "true" : undefined}
              className="flex items-center justify-between gap-6 px-4 py-2.5 text-sm hover:bg-sand/60"
            >
              {t(`languages.${l}`)}
              {l === locale && <Check className="size-4 text-terracotta" aria-hidden="true" />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
