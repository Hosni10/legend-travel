"use client";

import { m } from "framer-motion";
import { useEffect, type ReactNode } from "react";

let hasNavigated = false;

/** Soft fade between pages. Skipped on the first load so it never delays the initial paint. */
export default function SiteTemplate({ children }: { children: ReactNode }) {
  const animate = hasNavigated;
  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <m.div initial={animate ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
      {children}
    </m.div>
  );
}
