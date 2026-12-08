import type { ReactNode } from "react";
import { StarIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { StarDivider, ZelligePattern } from "@/components/ui/Ornaments";
export type NotFoundCopy = {
  eyebrow: string;
  title: string;
  text: string;
  home: string;
  trips: string;
};

interface NotFoundContentProps {
  copy: NotFoundCopy;
  actions: ReactNode;
  /** When true, shows a minimal wordmark bar (used outside the site shell). */
  standalone?: boolean;
  homeLinkLabel?: string;
  homeHref?: string;
}

export function NotFoundContent({
  copy,
  actions,
  standalone = false,
  homeLinkLabel,
  homeHref = "/",
}: NotFoundContentProps) {
  return (
    <>
      {standalone && homeLinkLabel && (
        <header className="border-b border-charcoal/10 bg-cream">
          <a href={homeHref} className="container-editorial flex py-5 text-charcoal" aria-label={homeLinkLabel}>
            <Logo />
          </a>
        </header>
      )}
      <section
        className={`relative overflow-hidden bg-charcoal text-cream ${
          standalone ? "flex min-h-[calc(100svh-5.5rem)] items-center py-20" : "py-28 md:py-36"
        }`}
      >
        <ZelligePattern className="text-sand" opacity={0.07} />
        <div className="container-editorial relative grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="eyebrow text-sand">{copy.eyebrow}</p>
            <p
              className="mt-4 font-display text-[clamp(4.5rem,12vw,8rem)] leading-[0.9] text-terracotta/85"
              aria-hidden="true"
            >
              404
            </p>
          </div>
          <div className="lg:col-span-8">
            <StarIcon className="size-5 text-terracotta" />
            <h1 className="mt-6 max-w-2xl text-display-md text-balance">{copy.title}</h1>
            <StarDivider className="my-8 max-w-md text-cream/35" />
            <p className="max-w-lg text-lg leading-relaxed text-cream/80">{copy.text}</p>
            <div className="mt-10 flex flex-wrap gap-4">{actions}</div>
          </div>
        </div>
      </section>
    </>
  );
}