import { getTranslations } from "next-intl/server";
import { WhatsAppIcon } from "@/components/ui/icons";
import { whatsappHref } from "@/lib/whatsapp";

export async function FloatingWhatsApp() {
  const t = await getTranslations("whatsapp");
  const href = whatsappHref(t("general"));
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("floating")}
      className="group fixed end-5 bottom-5 z-30 flex items-center gap-3 sm:end-8 sm:bottom-8"
    >
      <span className="pointer-events-none hidden translate-x-2 bg-charcoal px-4 py-2 text-xs font-medium text-cream opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100 md:block rtl:-translate-x-2">
        {t("floating")}
      </span>
      <span className="grid size-14 place-items-center rounded-full bg-atlas text-cream shadow-[0_12px_30px_-10px_rgba(36,35,31,0.6)] ring-1 ring-cream/20 transition-transform duration-300 ease-soft group-hover:scale-105">
        <WhatsAppIcon className="size-7" />
      </span>
    </a>
  );
}
