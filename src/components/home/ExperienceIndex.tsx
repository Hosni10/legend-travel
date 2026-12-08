"use client";

import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import type { CardImage } from "@/lib/view-models";

export interface ExperienceItem {
  key: string;
  title: string;
  description: string;
  image: CardImage;
  destinations: { slug: string; name: string }[];
}

/** Editorial index: hovering or focusing a title swaps the photograph beside it. */
export function ExperienceIndex({ items }: { items: ExperienceItem[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <ol className="lg:col-span-6">
        {items.map((item, i) => {
          const isActive = i === active;
          return (
            <li key={item.key} className="border-t border-charcoal/12 last:border-b">
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-expanded={isActive}
                className="group flex w-full items-baseline gap-5 py-6 text-start"
              >
                <span className="font-display text-base text-terracotta">{String(i + 1).padStart(2, "0")}</span>
                <span
                  className={`font-display text-3xl leading-tight transition-colors duration-300 md:text-[2.6rem] ${
                    isActive ? "text-charcoal" : "text-charcoal/40 group-hover:text-charcoal/70"
                  }`}
                >
                  {item.title}
                </span>
              </button>
              <div className={`grid transition-[grid-template-rows] duration-500 ease-soft ${isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <div className="ps-11 pb-7">
                    <div className="relative mb-5 aspect-[16/10] overflow-hidden lg:hidden">
                      <Image src={item.image.src} alt={item.image.alt} fill sizes="100vw" className="object-cover" />
                    </div>
                    <p className="max-w-md leading-relaxed text-ink-soft">{item.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                      {item.destinations.map((d) => (
                        <li key={d.slug}>
                          <Link
                            href={`/destinations/${d.slug}`}
                            tabIndex={isActive ? 0 : -1}
                            className="border-b border-terracotta/40 pb-0.5 font-medium text-terracotta hover:border-terracotta"
                          >
                            {d.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-sand arch [--arch-y:40%]">
          <AnimatePresence initial={false}>
            <m.div
              key={current.key}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
            >
              <Image src={current.image.src} alt={current.image.alt} fill sizes="45vw" className="object-cover" />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
