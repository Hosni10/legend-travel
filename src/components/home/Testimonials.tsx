import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getTestimonials } from "@/lib/content";

/** Renders only when verified testimonials exist. */
export async function Testimonials() {
  const testimonials = await getTestimonials();
  if (testimonials.length === 0) return null;
  const t = await getTranslations("home.testimonials");

  return (
    <section className="container-editorial py-24 md:py-32" aria-labelledby="testimonials">
      <SectionHeading align="center" eyebrow={t("eyebrow")} title={<span id="testimonials">{t("title")}</span>} />
      <ul className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.slice(0, 6).map((item, i) => (
          <Reveal as="li" key={item.id} delay={i * 0.08}>
            <figure className="flex h-full flex-col border-t border-charcoal/15 pt-8">
              <blockquote lang={item.locale} className="font-display text-2xl leading-snug">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-auto flex items-center justify-between pt-6 text-sm text-ink-soft">
                <span className="font-semibold text-charcoal">{item.author}</span>
                {item.sourceUrl && (
                  <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    {t("source")}
                  </a>
                )}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
