import type { Metadata } from "next";
import { buttonClass } from "@/components/ui/Button";
import { NotFoundContent } from "@/components/NotFoundContent";
import { site } from "@/content/site";
import en from "../../messages/en.json";

export const metadata: Metadata = {
  title: `${en.notFound.title} · ${site.name}`,
  robots: { index: false, follow: true },
};

/** Overrides Next.js’ built-in 404 shell at the app root. */
export default function RootNotFound() {
  return (
    <NotFoundContent
      copy={en.notFound}
      standalone
      homeHref="/en"
      homeLinkLabel={en.nav.homeLink}
      actions={
        <>
          <a href="/en" className={buttonClass()}>
            {en.notFound.home}
          </a>
          <a href="/en/trips" className={buttonClass("outline-light")}>
            {en.notFound.trips}
          </a>
        </>
      }
    />
  );
}