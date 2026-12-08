"use client";

import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { TripCard } from "@/components/cards/TripCard";
import { EXPERIENCE_TYPES, TRAVEL_CATEGORIES } from "@/content/types";
import { useUrlState } from "@/lib/use-url-state";
import type { TripCardData } from "@/lib/view-models";

const DURATIONS = [
  { key: "short", label: "durationShort", min: 0, max: 2 },
  { key: "medium", label: "durationMedium", min: 3, max: 5 },
  { key: "long", label: "durationLong", min: 6, max: Infinity },
] as const;

const FILTER_KEYS = ["destination", "duration", "experience", "category"] as const;
type FilterKey = (typeof FILTER_KEYS)[number];

interface Option {
  value: string;
  label: string;
}

export function TripExplorer({ trips, whatsappHref }: { trips: TripCardData[]; whatsappHref: string | null }) {
  const t = useTranslations();
  const [params, setParam] = useUrlState(FILTER_KEYS);

  const options = useMemo<Record<FilterKey, Option[]>>(() => {
    const destinations = new Map(trips.map((trip) => [trip.destinationSlug, trip.destinationName]));
    return {
      destination: [...destinations].map(([value, label]) => ({ value, label })),
      duration: DURATIONS.filter((d) => trips.some((trip) => trip.nights >= d.min && trip.nights <= d.max)).map((d) => ({
        value: d.key,
        label: t(`tripsPage.${d.label}`),
      })),
      experience: EXPERIENCE_TYPES.filter((e) => trips.some((trip) => trip.experiences.includes(e))).map((e) => ({
        value: e,
        label: t(`experienceTypes.${e}`),
      })),
      category: TRAVEL_CATEGORIES.filter((c) => trips.some((trip) => trip.categories.includes(c))).map((c) => ({
        value: c,
        label: t(`categories.${c}`),
      })),
    };
  }, [trips, t]);

  const results = useMemo(() => {
    const duration = DURATIONS.find((d) => d.key === params.duration);
    return trips.filter(
      (trip) =>
        (!params.destination || trip.destinationSlug === params.destination) &&
        (!duration || (trip.nights >= duration.min && trip.nights <= duration.max)) &&
        (!params.experience || trip.experiences.includes(params.experience as TripCardData["experiences"][number])) &&
        (!params.category || trip.categories.includes(params.category as TripCardData["categories"][number])),
    );
  }, [trips, params]);

  const active = FILTER_KEYS.some((key) => params[key]);

  return (
    <div>
      <fieldset className="lg:max-w-[62%]">
        <legend className="eyebrow text-ink-soft">{t("tripsPage.filters")}</legend>
        <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4">
          {FILTER_KEYS.map((key) => (
            <label key={key} className="block">
              <span className="text-xs font-semibold text-charcoal">{t(`tripsPage.${key}`)}</span>
              <span className="relative mt-2 block">
                <select
                  value={params[key] ?? ""}
                  onChange={(e) => setParam(key, e.target.value || null)}
                  className="w-full appearance-none border-b border-charcoal/30 bg-transparent py-2.5 pe-7 text-sm outline-none focus:border-terracotta"
                >
                  <option value="">{t("tripsPage.all")}</option>
                  {options[key].map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute end-0 top-1/2 size-4 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-10 flex items-center justify-between gap-4 border-t border-charcoal/10 pt-6 text-sm">
        <p className="text-ink-soft" aria-live="polite">
          {t("tripsPage.results", { count: results.length, n: String(results.length) })}
        </p>
        {active && (
          <button
            type="button"
            onClick={() => FILTER_KEYS.forEach((key) => setParam(key, null))}
            className="font-semibold text-terracotta underline-offset-4 hover:underline"
          >
            {t("tripsPage.reset")}
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="flex flex-col items-center py-24 text-center">
          <p className="font-display text-3xl text-charcoal">{t("tripsPage.noResults")}</p>
          <p className="mt-4 max-w-md text-ink-soft">{t("tripsPage.noResultsHint")}</p>
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 font-semibold text-atlas underline underline-offset-4 hover:text-atlas-deep"
            >
              {t("nav.whatsapp")}
            </a>
          )}
        </div>
      ) : (
        <ul className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((trip) => (
            <li key={trip.slug}>
              <TripCard trip={trip} ctaLabel={t("common.viewDetails")} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
