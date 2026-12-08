import Image from "next/image";
import type { ReactNode } from "react";
import type { CardImage } from "@/lib/view-models";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  image?: CardImage;
  caption?: string;
  /** "photo": full-bleed photograph. "split": dark band with an arched image. */
  variant?: "photo" | "split";
  breadcrumbs?: ReactNode;
  children?: ReactNode;
}

/** Same footprint as the photo hero, shown while a detail page streams in. */
export function PageHeroSkeleton() {
  return <div className="min-h-[78svh] bg-charcoal" aria-hidden="true" />;
}

export function PageHero({ eyebrow, title, intro, image, caption, variant = "split", breadcrumbs, children }: PageHeroProps) {
  if (variant === "photo" && image) {
    return (
      <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-charcoal text-cream">
        <Image src={image.src} alt={image.alt} fill priority fetchPriority="high" sizes="100vw" className="animate-settle object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/35 to-charcoal/30" aria-hidden="true" />
        <div className="container-editorial relative pt-36 pb-14 md:pb-16">
          {breadcrumbs}
          {eyebrow && <p className="eyebrow mt-6 animate-rise text-sand">{eyebrow}</p>}
          <h1 className="mt-4 max-w-4xl animate-rise text-display-lg [animation-delay:120ms]">{title}</h1>
          {intro && <div className="mt-6 max-w-2xl animate-rise text-lg leading-relaxed text-cream/85 [animation-delay:240ms]">{intro}</div>}
          {children}
          {caption && <p className="mt-10 border-t border-cream/20 pt-4 text-end text-xs text-cream/55">{caption}</p>}
        </div>
      </section>
    );
  }

  return (
    <section className="relative z-10 bg-charcoal text-cream">
      <div className="container-editorial grid gap-12 pt-36 pb-16 md:pt-44 lg:grid-cols-12 lg:items-end lg:pb-24">
        <div className="lg:col-span-7">
          {breadcrumbs}
          {eyebrow && <p className="eyebrow animate-rise text-beige">{eyebrow}</p>}
          <h1 className="mt-5 animate-rise text-display-lg text-balance [animation-delay:120ms]">{title}</h1>
          {intro && <div className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-cream/75 [animation-delay:240ms]">{intro}</div>}
          {children}
        </div>
        {image && (
          <div className="relative hidden lg:col-span-4 lg:col-start-9 lg:block">
            <div className="relative aspect-[4/5] translate-y-36 overflow-hidden arch [--arch-y:40%]">
              <Image src={image.src} alt={image.alt} fill priority sizes="30vw" className="animate-settle object-cover" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
