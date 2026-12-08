"use client";

import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useDeferredValue, useMemo } from "react";
import { DestinationCard } from "@/components/cards/DestinationCard";
import type { Region } from "@/content/types";
import { useUrlState } from "@/lib/use-url-state";
import type { DestinationCardData } from "@/lib/view-models";

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export function DestinationExplorer({ destinations, regions }: { destinations: DestinationCardData[]; regions: Region[] }) {
  const t = useTranslations();
  const [params, setParam] = useUrlState(["q", "region"]);
  const query = params.q ?? "";
  const deferredQuery = useDeferredValue(query);
  const region = (params.region as Region | undefined) ?? null;

  const results = useMemo(() => {
    const q = normalize(deferredQuery.trim());
    return destinations.filter(
      (d) => (!region || d.region === region) && (!q || normalize(d.searchText).includes(q)),
    );
  }, [destinations, deferredQuery, region]);

  const chip = (active: boolean) =>
    `whitespace-nowrap border px-4 py-2 text-sm transition-colors ${
      active ? "border-charcoal bg-charcoal text-cream" : "border-charcoal/20 hover:border-charcoal"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-charcoal/10 pb-8 lg:max-w-[62%] lg:border-0">
        <label className="relative block w-full max-w-md">
          <span className="sr-only">{t("destinationsPage.searchLabel")}</span>
          <Search className="pointer-events-none absolute start-0 top-1/2 size-4 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setParam("q", e.target.value || null)}
            placeholder={t("destinationsPage.searchPlaceholder")}
            className="w-full border-b border-charcoal/30 bg-transparent py-3 ps-7 pe-8 text-base outline-none placeholder:text-ink-soft/70 focus:border-terracotta [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setParam("q", null)}
              className="absolute end-0 top-1/2 -translate-y-1/2 p-1 text-ink-soft hover:text-charcoal"
              aria-label={t("destinationsPage.clear")}
            >
              <X className="size-4" />
            </button>
          )}
        </label>

        <div role="group" aria-label={t("destinationsPage.filterByRegion")} className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap md:overflow-visible">
          <button type="button" aria-pressed={!region} className={chip(!region)} onClick={() => setParam("region", null)}>
            {t("destinationsPage.allRegions")}
          </button>
          {regions.map((r) => (
            <button key={r} type="button" aria-pressed={region === r} className={chip(region === r)} onClick={() => setParam("region", r)}>
              {t(`regions.${r}`)}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-ink-soft" aria-live="polite">
        {t("destinationsPage.results", { count: results.length, n: String(results.length) })}
      </p>

      {results.length === 0 ? (
        <p className="py-24 text-center text-lg text-ink-soft">{t("destinationsPage.noResults")}</p>
      ) : (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {results.map((d) => (
            <li key={d.slug}>
              <DestinationCard destination={d} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
