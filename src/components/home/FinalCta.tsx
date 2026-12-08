import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/Reveal";
import { ExternalButton, LinkButton } from "@/components/ui/Button";
import { StarIcon, WhatsAppIcon } from "@/components/ui/icons";
import { ZelligePattern } from "@/components/ui/Ornaments";
import { whatsappHref } from "@/lib/whatsapp";

interface FinalCtaProps {
  title?: string;
  text?: string;
  message?: string;
}

export async function FinalCta({ title, text, message }: FinalCtaProps) {
  const t = await getTranslations();
  const href = whatsappHref(message ?? t("whatsapp.general"));

  return (
    <section className="relative overflow-hidden bg-terracotta py-24 text-cream md:py-32">
      <ZelligePattern className="text-cream" opacity={0.1} />
      <Reveal className="container-editorial relative flex flex-col items-center text-center">
        <StarIcon className="size-6 text-sand" />
        <h2 className="mt-8 max-w-4xl text-display-lg text-balance">{title ?? t("home.finalCta.title")}</h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85">{text ?? t("home.finalCta.text")}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {href ? (
            <ExternalButton href={href} variant="light">
              <WhatsAppIcon className="size-4.5 text-atlas" />
              {t("home.finalCta.primary")}
            </ExternalButton>
          ) : (
            <LinkButton href="/contact" variant="light">
              {t("common.contactUs")}
            </LinkButton>
          )}
          <LinkButton href="/trips" variant="outline-light">
            {t("home.finalCta.secondary")}
          </LinkButton>
        </div>
      </Reveal>
    </section>
  );
}
