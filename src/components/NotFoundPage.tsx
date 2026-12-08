import { getTranslations } from "next-intl/server";
import { LinkButton } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { NotFoundContent } from "@/components/NotFoundContent";
import { Link } from "@/i18n/navigation";

interface NotFoundPageProps {
  /** When true, shows a minimal wordmark bar (used outside the site shell). */
  standalone?: boolean;
}

export async function NotFoundPage({ standalone = false }: NotFoundPageProps) {
  const t = await getTranslations("notFound");
  const nav = await getTranslations("nav");

  const copy = {
    eyebrow: t("eyebrow"),
    title: t("title"),
    text: t("text"),
    home: t("home"),
    trips: t("trips"),
  };

  const header =
    standalone ? (
      <header className="border-b border-charcoal/10 bg-cream">
        <Link href="/" className="container-editorial flex py-5 text-charcoal" aria-label={nav("homeLink")}>
          <Logo />
        </Link>
      </header>
    ) : null;

  return (
    <>
      {header}
      <NotFoundContent
        copy={copy}
        actions={
        <>
          <LinkButton href="/">{copy.home}</LinkButton>
          <LinkButton href="/trips" variant="outline-light">
            {copy.trips}
          </LinkButton>
        </>
        }
      />
    </>
  );
}