"use client";

import { useCallback, useEffect, useState } from "react";

type Params<K extends string> = Partial<Record<K, string>>;

/**
 * Mirrors a few filter values in the query string (shareable links) without triggering
 * server navigation. Values are read after mount, so prerendered HTML shows the full list.
 */
export function useUrlState<K extends string>(keys: readonly K[]): [Params<K>, (key: K, value: string | null) => void] {
  const [params, setParams] = useState<Params<K>>({});

  useEffect(() => {
    const search = new URLSearchParams(window.location.search);
    const initial: Params<K> = {};
    for (const key of keys) {
      const value = search.get(key);
      if (value) initial[key] = value;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from the URL once on mount
    setParams(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setParam = useCallback((key: K, value: string | null) => {
    setParams((prev) => {
      const next = { ...prev };
      if (value) next[key] = value;
      else delete next[key];
      return next;
    });
    const url = new URL(window.location.href);
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
    window.history.replaceState(window.history.state, "", url);
  }, []);

  return [params, setParam];
}
